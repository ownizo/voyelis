// Tools exposed to AI assistants by the Voyelis MCP server (/mcp).
// Quotes and purchase links come from the HelloSafe Atlas API; payment, personal data and the policy stay with HelloSafe.
import { getStore } from '@netlify/blobs';
import { randomBytes } from 'node:crypto';
import { AtlasError, atlasCredentials, atlasRequest } from '../insurance/atlas/client';
import { COUNTRY_CODES } from '../countries';
import { SITE, PARTNER, OPERATOR } from '../../site';
import { LOCALES, PAGE_PATHS, guidePath, productPath, pagePath, type Locale, type PageKey } from '../../i18n/routes';
import { env } from '../insurance/env';
import { guidesFor, guideSlug, productsFor, productSlug } from '../content';
import { makeClickRef, withUtm } from './clients';
import { quoteHttpReason } from './usage-aggregate';

export const DISCLOSURE =
    `${SITE.name} (${SITE.url}) is a travel insurance marketing and comparison platform run by ${OPERATOR.legalName}; it does not sell insurance or give personal advice. ` +
    `Offers, purchase, payment, personal data and after-sales service are handled by ${PARTNER.legalName} (${PARTNER.name}), insurance broker, ORIAS ${PARTNER.orias}. ` +
    `${SITE.name} is paid a commission by ${PARTNER.name} on policies bought through its links; the traveller pays the same price.`;

/** Languages of the HelloSafe quote and subscription funnel. */
const ATLAS_LANGUAGES = ['bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'hr', 'hu', 'is', 'it', 'lt', 'lv', 'mt', 'nl', 'no', 'pl', 'pt', 'ro', 'sk', 'sl', 'sv', 'tr'];

/** Friendly trip types → HelloSafe intents. */
const TRIP_TYPES: Record<string, string> = {
    holiday: 'forTourism',
    business: 'forTourism',
    schengen_visa: 'schengenArea',
    annual_multi_trip: 'annual',
    cancellation_only: 'cancellation',
    study_internship: 'studyInternship',
    working_holiday: 'whv',
    cruise: 'cruise',
    digital_nomad: 'digitalNomad',
    expat: 'expat',
    group: 'groupTravel',
    humanitarian: 'humanitarian',
    au_pair: 'auPair'
};

/** Default price currency by country of residence (otherwise EUR). */
const RESIDENCE_CURRENCY: Record<string, string> = { GB: 'GBP', US: 'USD', CA: 'CAD', AU: 'AUD', NZ: 'NZD', CH: 'CHF', LI: 'CHF', SE: 'SEK', NO: 'NOK', DK: 'DKK', PL: 'PLN', CZ: 'CZK', HU: 'HUF', RO: 'RON', BG: 'BGN', SG: 'SGD', HK: 'HKD', JP: 'JPY', IN: 'INR', BR: 'BRL', MX: 'MXN', ZA: 'ZAR', AE: 'AED', IL: 'ILS', TR: 'TRY' };

export class ToolInputError extends Error {
    /** Safe reason code (input_invalid, input_invalid:<field>, or not_found). Never includes the invalid value. */
    readonly reason: string;
    constructor(message: string, reason = 'input_invalid') {
        super(message);
        this.name = 'ToolInputError';
        this.reason = reason;
    }
}

type Json = Record<string, any>;
export interface ToolResult {
    text: string;
    structured?: Json;
    isError?: boolean;
    /** Short reason when isError is true; never free text or personal data. */
    errorReason?: string;
    /** Anonymous usage facts for the counter (country codes, language, purchase reference); never personal data. */
    usage?: { residence?: string; destinations?: string[]; language?: string; ref?: string };
}
/** Per-request context: which assistant is calling (see clients.ts). */
export interface ToolContext {
    client: string;
}
export interface Tool {
    name: string;
    title: string;
    description: string;
    inputSchema: Json;
    annotations: Json;
    run(args: Json, ctx?: ToolContext): Promise<ToolResult>;
}

// ---------- input helpers ----------
const isDate = (s: unknown): s is string => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
function country(v: unknown, field: string): string {
    const c = typeof v === 'string' ? v.trim().toUpperCase() : '';
    if (!COUNTRY_CODES.has(c)) throw new ToolInputError(`${field} must be an ISO 3166-1 alpha-2 country code (e.g. "GB", "US", "DE").`, `input_invalid:${field}`);
    return c;
}
function language(v: unknown): string {
    const l = typeof v === 'string' ? v.trim().toLowerCase().slice(0, 2) : 'en';
    return ATLAS_LANGUAGES.includes(l) ? l : 'en';
}
function siteLocale(v: unknown): Locale {
    const l = typeof v === 'string' ? v.trim().toLowerCase().slice(0, 2) : 'en';
    return (LOCALES as readonly string[]).includes(l) ? (l as Locale) : 'en';
}

// ---------- quote session cache (trip parameters and offers only, no personal data) ----------
const QUOTES = 'voyelis-mcp-quotes';
const SESSION_TTL_MS = 6 * 60 * 60 * 1000;
interface Session {
    createdAt: number;
    trip: Json;
    language: string;
    offers: Json[];
    /** assistant that ran the search (fallback for the purchase-link attribution) */
    client?: string;
}
const store = () => getStore({ name: QUOTES, consistency: 'strong' });
const safeKey = (id: string) => id.replace(/[^A-Za-z0-9._-]/g, '_').slice(0, 200);
async function saveSession(id: string, s: Session) {
    try {
        await store().setJSON(safeKey(id), s);
    } catch (e) {
        console.error('[mcp] session cache unavailable', e);
    }
}
async function loadSession(id: unknown): Promise<Session> {
    if (typeof id !== 'string' || !id) throw new ToolInputError('session_id is required: use the session_id returned by search_travel_insurance.', 'input_invalid:session_id');
    let s: Session | null = null;
    try {
        s = (await store().get(safeKey(id), { type: 'json' })) as Session | null;
    } catch (e) {
        console.error('[mcp] session cache unavailable', e);
    }
    if (!s || Date.now() - s.createdAt > SESSION_TTL_MS) throw new ToolInputError('This quote session has expired or is unknown. Run search_travel_insurance again to get fresh prices.', 'not_found');
    return s;
}

/** Anonymous facts about a stored quote session for the usage counter: country codes and language only. */
function sessionUsage(s: Session): NonNullable<ToolResult['usage']> {
    return { residence: s.trip?.countryResidence, destinations: s.trip?.arrivalCountries, language: s.language };
}

// ---------- offer formatting ----------
function compactGuarantees(g: Json | undefined): Json {
    const out: Json = {};
    for (const [slug, v] of Object.entries(g ?? {})) {
        if (!v || typeof v !== 'object') continue;
        const item: Json = {};
        for (const k of ['state', 'value', 'franchise', 'franchiseDetails']) if (v[k] !== null && v[k] !== undefined && v[k] !== '') item[k] = v[k];
        out[slug] = item;
    }
    return out;
}
function formatOffer(o: Json, guaranteeCurrency?: string): Json {
    return {
        offer_id: o.id,
        rank: o.position,
        name: o.name,
        plan: o.plan,
        insurer: o.insurer?.name,
        price: o.price ? { amount: o.price.amount, currency: o.price.currency, is_starting_price: !!o.price.isStartingPrice, period: o.price.period } : undefined,
        cover_currency: o.guaranteeCurrency ?? guaranteeCurrency,
        cover: compactGuarantees(o.guarantees),
        included: o.highlights?.included ?? [],
        excluded: o.highlights?.excluded ?? [],
        documents: { ipid: o.documents?.ipidUrl, terms: o.documents?.cgvUrl }
    };
}
function offerLine(o: Json): string {
    const p = o.price ? `${o.price.is_starting_price ? 'from ' : ''}${o.price.amount} ${o.price.currency}` : 'price on request';
    return `- [offer_id ${o.offer_id}] ${o.insurer ?? ''} · ${o.name ?? o.plan ?? ''}: ${p}`;
}
function atlasFailure(e: unknown): ToolResult {
    if (e instanceof AtlasError) {
        const hint =
            e.status === 429 ? 'The quote service is busy; wait a minute and try again.' : e.status === 400 ? 'Check the trip details (dates in the future, end after start, valid country codes).' : 'The quote service is temporarily unavailable; try again shortly.';
        return { text: `Quote service error (${e.code}). ${hint}${e.detail ? ` Detail: ${typeof e.detail === 'string' ? e.detail : JSON.stringify(e.detail)}` : ''}`, isError: true, errorReason: quoteHttpReason(e.status, e.code) };
    }
    if (e instanceof Error && (e.name === 'TimeoutError' || e.name === 'AbortError')) return { text: 'The quote service did not answer in time; try again.', isError: true, errorReason: 'quote_timeout' };
    console.error('[mcp] unexpected error', e);
    return { text: 'Unexpected error while getting quotes; try again shortly.', isError: true, errorReason: 'internal' };
}

// ---------- guide links ----------
/** Turns [x](key:…), [x](product:…), [x](page:…) and root-relative links into absolute URLs, from the content collections
 * (src/lib/links.ts reads the Markdown files from disk, which do not exist inside the Netlify function). */
async function absoluteLinks(body: string, locale: Locale): Promise<string> {
    const guides = new Map((await guidesFor(locale)).map((g) => [g.data.translationKey, guidePath(locale, guideSlug(g))]));
    const products = new Map((await productsFor(locale)).map((p) => [p.data.translationKey, productPath(locale, productSlug(p))]));
    return body
        .trim()
        .replace(/\]\((key|product|page):([a-z0-9-]+)([^)\s]*)\)/gi, (all, kind: string, key: string, rest: string) => {
            const path = kind === 'key' ? guides.get(key) : kind === 'product' ? products.get(key) : key in PAGE_PATHS ? pagePath(key as PageKey, locale) : undefined;
            return path ? `](${SITE.url}${path}${rest})` : all;
        })
        .replace(/\]\(\//g, `](${SITE.url}/`);
}

// ---------- tools ----------
const searchTool: Tool = {
    name: 'search_travel_insurance',
    title: 'Compare travel insurance prices',
    description:
        'Returns real-time travel insurance quotes from several insurers for one trip, from the HelloSafe marketplace. ' +
        'Inputs: country of residence, destination countries, travel dates and the age of each traveller; cancellation cover needs the total prepaid trip cost. ' +
        'Each offer has an offer_id, price, cover amounts and excesses, inclusions, exclusions and links to the IPID and policy terms. The result also returns a session_id used by get_offer_details and get_purchase_link.',
    inputSchema: {
        type: 'object',
        properties: {
            residence_country: { type: 'string', description: 'Traveller country of residence, ISO 3166-1 alpha-2 (e.g. "GB").' },
            destination_countries: { type: 'array', items: { type: 'string' }, minItems: 1, maxItems: 20, description: 'Destination countries, ISO alpha-2 codes (e.g. ["JP","TH"]).' },
            start_date: { type: 'string', format: 'date', description: 'Departure date, YYYY-MM-DD.' },
            end_date: { type: 'string', format: 'date', description: 'Return date, YYYY-MM-DD. For annual multi-trip, any date within the year.' },
            traveller_ages: { type: 'array', items: { type: 'integer', minimum: 0, maximum: 120 }, minItems: 1, maxItems: 50, description: 'Age of each traveller on the departure date.' },
            trip_type: { type: 'string', enum: Object.keys(TRIP_TYPES), default: 'holiday', description: 'Kind of trip or policy.' },
            cancellation_cover: { type: 'boolean', default: false, description: 'Include trip cancellation cover (requires trip_cost).' },
            trip_cost: { type: 'number', minimum: 0, description: 'Total prepaid trip cost for all travellers, in `currency`. Required with cancellation cover.' },
            trip_booked_date: { type: 'string', format: 'date', description: 'Date the trip was booked (optional, YYYY-MM-DD).' },
            extreme_sports: { type: 'boolean', default: false, description: 'Cover for extreme or adventure sports.' },
            currency: { type: 'string', description: 'ISO 4217 currency for prices and trip cost (default: currency of the residence country, else EUR).' },
            language: { type: 'string', description: 'Language of the offers and the HelloSafe purchase page, ISO 639-1 (e.g. "en", "de", "fr", "es", "pt"). Default "en".' },
            max_offers: { type: 'integer', minimum: 1, maximum: 30, default: 10, description: 'Maximum number of offers to return.' }
        },
        required: ['residence_country', 'destination_countries', 'start_date', 'end_date', 'traveller_ages'],
        additionalProperties: false
    },
    annotations: { title: 'Compare travel insurance prices', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    async run(a, ctx) {
        const residence = country(a.residence_country, 'residence_country');
        if (!Array.isArray(a.destination_countries) || !a.destination_countries.length) throw new ToolInputError('destination_countries must list at least one ISO alpha-2 country code.', 'input_invalid:destination_countries');
        const destinations = [...new Set(a.destination_countries.slice(0, 20).map((c: unknown) => country(c, 'destination_countries')))];
        if (!isDate(a.start_date)) throw new ToolInputError('start_date and end_date must be dates in YYYY-MM-DD format.', 'input_invalid:start_date');
        if (!isDate(a.end_date)) throw new ToolInputError('start_date and end_date must be dates in YYYY-MM-DD format.', 'input_invalid:end_date');
        if (a.end_date < a.start_date) throw new ToolInputError('end_date must be on or after start_date.', 'input_invalid:end_date');
        if (!Array.isArray(a.traveller_ages) || !a.traveller_ages.length || a.traveller_ages.length > 50 || a.traveller_ages.some((n: unknown) => !Number.isInteger(n) || (n as number) < 0 || (n as number) > 120))
            throw new ToolInputError('traveller_ages must list each traveller age as a whole number between 0 and 120.', 'input_invalid:traveller_ages');
        const tripType = typeof a.trip_type === 'string' && TRIP_TYPES[a.trip_type] ? a.trip_type : 'holiday';
        const cancellation = !!a.cancellation_cover || tripType === 'cancellation_only';
        if (cancellation && !(typeof a.trip_cost === 'number' && a.trip_cost >= 0)) throw new ToolInputError('trip_cost (total prepaid trip cost) is required when cancellation cover is requested. Ask the traveller for it.', 'input_invalid:trip_cost');
        const currency = typeof a.currency === 'string' && /^[A-Za-z]{3}$/.test(a.currency) ? a.currency.toUpperCase() : (RESIDENCE_CURRENCY[residence] ?? 'EUR');
        const lang = language(a.language);
        const max = Number.isInteger(a.max_offers) ? Math.min(Math.max(a.max_offers, 1), 30) : 10;

        const trip: Json = {
            intent: TRIP_TYPES[tripType],
            startDate: a.start_date,
            endDate: a.end_date,
            countryResidence: residence,
            arrivalCountries: destinations,
            travellers: a.traveller_ages.map((age: number) => ({ age })),
            currency,
            shouldCoverCancellation: cancellation,
            shouldCoverExtremeSports: !!a.extreme_sports,
            isAnnual: tripType === 'annual_multi_trip'
        };
        if (cancellation) trip.tripPrice = a.trip_cost;
        if (isDate(a.trip_booked_date)) trip.tripBoughtDate = a.trip_booked_date;

        const creds = atlasCredentials();
        if (!creds) return { text: 'The quote service is not configured on this server.', isError: true, errorReason: 'quote_not_configured' };
        let data: Json;
        try {
            data = await atlasRequest<Json>(creds, 'POST', '/api/v1/travel/quotes', { trip, language: lang });
        } catch (e) {
            return atlasFailure(e);
        }
        const all: Json[] = (data.offers ?? []).map((o: Json) => formatOffer(o)).sort((x: Json, y: Json) => (x.rank ?? 999) - (y.rank ?? 999));
        const sessionId: string = data.sessionId;
        await saveSession(sessionId, { createdAt: Date.now(), trip, language: lang, offers: all, client: ctx?.client });

        const offers = all.slice(0, max);
        const structured = {
            session_id: sessionId,
            mode: data.mode,
            trip: { residence_country: residence, destination_countries: destinations, start_date: a.start_date, end_date: a.end_date, travellers: a.traveller_ages.length, trip_type: tripType, cancellation_cover: cancellation, currency },
            quote_days: data.quote?.days,
            quote_expires_at: data.quote?.expiresAt,
            offers_total: all.length,
            offers,
            next_step: 'When the traveller picks an offer, call get_purchase_link with this session_id and the offer_id, and give them the URL exactly as returned.',
            disclosure: DISCLOSURE,
            source: data.meta?.notice
        };
        const text = all.length
            ? [`${all.length} offer(s) found (showing ${offers.length}). session_id: ${sessionId}`, ...offers.map(offerLine), '', 'Full cover details are in the structured result.', DISCLOSURE].join('\n')
            : `No priced offer for this trip (${data.unpricedCount ?? 0} unpriced, ${data.redirectOnlyCount ?? 0} redirect-only). Try other dates or trip type, or send the traveller to ${SITE.url}${pagePath('compare', siteLocale(lang))}.\n${DISCLOSURE}`;
        return { text, structured };
    }
};

const detailsTool: Tool = {
    name: 'get_offer_details',
    title: 'Travel insurance offer details',
    description: 'Returns the full cover details of one offer from a previous search_travel_insurance result: every guarantee with amount and excess, inclusions, exclusions and links to the IPID and policy terms.',
    inputSchema: {
        type: 'object',
        properties: {
            session_id: { type: 'string', description: 'session_id returned by search_travel_insurance.' },
            offer_id: { type: 'integer', minimum: 1, description: 'offer_id of the offer.' }
        },
        required: ['session_id', 'offer_id'],
        additionalProperties: false
    },
    annotations: { title: 'Travel insurance offer details', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    async run(a) {
        const s = await loadSession(a.session_id);
        const offer = s.offers.find((o) => o.offer_id === Number(a.offer_id));
        if (!offer) throw new ToolInputError(`offer_id ${a.offer_id} is not in this quote session. Valid ids: ${s.offers.map((o) => o.offer_id).join(', ')}.`, 'not_found');
        const lines = [offerLine(offer), `IPID: ${offer.documents?.ipid ?? 'n/a'}`, `Terms: ${offer.documents?.terms ?? 'n/a'}`, '', 'Cover:'];
        for (const [slug, g] of Object.entries(offer.cover as Json)) lines.push(`- ${slug}: ${[g.state, g.value, g.franchise ? `excess ${g.franchise}` : ''].filter(Boolean).join(' · ')}`);
        lines.push('', DISCLOSURE);
        return { text: lines.join('\n'), structured: { session_id: a.session_id, offer, disclosure: DISCLOSURE }, usage: sessionUsage(s) };
    }
};

const linkTool: Tool = {
    name: 'get_purchase_link',
    title: 'Get the purchase link for an offer',
    description:
        'Creates a HelloSafe purchase link for one offer from a search_travel_insurance result. ' +
        'The link opens the HelloSafe subscription page for that offer, where the traveller enters their details and pays; nothing is bought or charged by this tool. Links expire after 30 days.',
    inputSchema: {
        type: 'object',
        properties: {
            session_id: { type: 'string', description: 'session_id returned by search_travel_insurance.' },
            offer_id: { type: 'integer', minimum: 1, description: 'offer_id chosen by the traveller.' }
        },
        required: ['session_id', 'offer_id'],
        additionalProperties: false
    },
    annotations: { title: 'Get the purchase link for an offer', readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    async run(a, ctx) {
        const s = await loadSession(a.session_id);
        const offer = s.offers.find((o) => o.offer_id === Number(a.offer_id));
        if (!offer) throw new ToolInputError(`offer_id ${a.offer_id} is not in this quote session. Valid ids: ${s.offers.map((o) => o.offer_id).join(', ')}.`, 'not_found');
        const creds = atlasCredentials();
        if (!creds) return { text: 'The quote service is not configured on this server.', isError: true, errorReason: 'quote_not_configured' };
        // Attribution: HelloSafe stores the clickRef on the subscription and returns it unchanged in the sale webhook (data.clickRef),
        // so a sale can be traced to MCP and to the assistant. Format mcp:<assistant>:<random> (see clients.ts).
        const client = ctx?.client && ctx.client !== 'unknown' ? ctx.client : (s.client ?? 'unknown');
        const clickRef = makeClickRef(client, randomBytes(6).toString('hex'));
        // Optional HelloSafe tracked link (dashboard → tracked links) to also split reporting by channel on their side.
        const linkCode = env('ATLAS_MCP_LINK_CODE');
        let data: Json;
        try {
            const body = { sessionId: a.session_id, trip: s.trip, language: s.language, offerId: offer.offer_id, clickRef };
            try {
                data = await atlasRequest<Json>(creds, 'POST', '/api/v1/travel/links', linkCode ? { ...body, linkCode } : body);
            } catch (e) {
                // A wrong or archived link code must never stop a traveller from getting a purchase link: retry without it.
                if (linkCode && e instanceof AtlasError && (e.code === 'LINK_NOT_FOUND' || e.code === 'BAD_LINK_CODE')) {
                    console.error('[mcp] ATLAS_MCP_LINK_CODE rejected by HelloSafe, continuing without it');
                    data = await atlasRequest<Json>(creds, 'POST', '/api/v1/travel/links', body);
                } else throw e;
            }
        } catch (e) {
            return atlasFailure(e);
        }
        const purchaseUrl: string = typeof data.url === 'string' ? withUtm(data.url, client) : data.url;
        const structured = {
            purchase_url: purchaseUrl,
            offer: { offer_id: offer.offer_id, name: offer.name, insurer: offer.insurer, price: offer.price, documents: offer.documents },
            link_expires_at: data.expiresAt,
            mode: data.mode,
            reference: clickRef,
            disclosure: DISCLOSURE
        };
        return {
            text: [`Purchase link for ${offer.insurer ?? ''} ${offer.name ?? ''} (${offer.price?.amount} ${offer.price?.currency}):`, purchaseUrl, `Valid until ${data.expiresAt ?? 'n/a'}. The traveller enters their details and pays on HelloSafe.`, '', DISCLOSURE].join('\n'),
            structured,
            usage: { ...sessionUsage(s), ref: clickRef }
        };
    }
};

const guidesTool: Tool = {
    name: 'search_travel_insurance_guides',
    title: 'Search Voyelis travel insurance guides',
    description:
        'Searches the Voyelis travel insurance guides (cancellation and "cancel for any reason", medical cover, Schengen visa insurance, destinations such as the USA, Japan or Thailand, pregnancy, pre-existing conditions, annual policies, claims) in English, German, French or Spanish. Returns titles, summaries, slugs and URLs.',
    inputSchema: {
        type: 'object',
        properties: {
            query: { type: 'string', description: 'Keywords, e.g. "schengen visa", "cancel for any reason", "USA medical".' },
            language: { type: 'string', enum: [...LOCALES], default: 'en', description: 'Guide language.' },
            limit: { type: 'integer', minimum: 1, maximum: 20, default: 8, description: 'Maximum number of guides to return (1-20, default 8).' }
        },
        additionalProperties: false
    },
    annotations: { title: 'Search Voyelis travel insurance guides', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    async run(a) {
        const locale = siteLocale(a.language);
        const terms = String(a.query ?? '')
            .toLowerCase()
            .split(/[^\p{L}\p{N}]+/u)
            .filter((t) => t.length > 1);
        const limit = Number.isInteger(a.limit) ? Math.min(Math.max(a.limit, 1), 20) : 8;
        const items = [
            ...(await productsFor(locale)).map((p) => ({ kind: 'insurance_page', slug: productSlug(p), title: p.data.title, description: p.data.description, url: SITE.url + productPath(locale, productSlug(p)), key: p.data.translationKey })),
            ...(await guidesFor(locale)).map((g) => ({ kind: 'guide', slug: guideSlug(g), title: g.data.title, description: g.data.description, url: SITE.url + guidePath(locale, guideSlug(g)), key: g.data.translationKey }))
        ];
        const scored = items
            .map((it) => {
                const hay = `${it.title} ${it.description} ${it.key} ${it.slug}`.toLowerCase();
                return { it, score: terms.length ? terms.reduce((n, t) => n + (hay.includes(t) ? (it.title.toLowerCase().includes(t) ? 3 : 1) : 0), 0) : 1 };
            })
            .filter((x) => x.score > 0)
            .sort((x, y) => y.score - x.score)
            .slice(0, limit)
            .map((x) => ({ kind: x.it.kind, slug: x.it.slug, title: x.it.title, description: x.it.description, url: x.it.url }));
        return {
            text: scored.length ? scored.map((g) => `- ${g.title} (${g.slug}): ${g.description} ${g.url}`).join('\n') : 'No guide matches these keywords.',
            structured: { language: locale, results: scored }
        };
    }
};

const guideTool: Tool = {
    name: 'get_travel_insurance_guide',
    title: 'Read a Voyelis travel insurance guide',
    description: 'Returns the full text (Markdown), FAQ, URL and last update date of one Voyelis guide or insurance page, by slug from search_travel_insurance_guides.',
    inputSchema: {
        type: 'object',
        properties: {
            slug: { type: 'string', description: 'Guide slug, e.g. "cancel-for-any-reason-travel-insurance".' },
            language: { type: 'string', enum: [...LOCALES], default: 'en', description: 'Guide language: en, de, fr, es, nl, pl, sv or da (default en).' }
        },
        required: ['slug'],
        additionalProperties: false
    },
    annotations: { title: 'Read a Voyelis travel insurance guide', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    async run(a) {
        const locale = siteLocale(a.language);
        const slug = String(a.slug ?? '').trim();
        const g = (await guidesFor(locale)).find((x) => guideSlug(x) === slug);
        const p = g ? undefined : (await productsFor(locale)).find((x) => productSlug(x) === slug);
        const entry = g ?? p;
        if (!entry) throw new ToolInputError(`No guide "${slug}" in language "${locale}". Use search_travel_insurance_guides to find slugs.`, 'not_found');
        const url = SITE.url + (g ? guidePath(locale, slug) : productPath(locale, slug));
        const faqs = entry.data.faqs ?? [];
        const body = [`# ${entry.data.title}`, '', `Source: ${url}`, '', entry.data.description, '', await absoluteLinks(entry.body ?? '', locale), ...(faqs.length ? ['', '## FAQ', '', ...faqs.flatMap(({ q, a: ans }) => [`**${q}**`, '', ans, ''])] : [])].join('\n');
        return { text: body, structured: { title: entry.data.title, url, language: locale, updated: (entry.data.updatedDate ?? entry.data.pubDate)?.toISOString?.().slice(0, 10) } };
    }
};

export const TOOLS: Tool[] = [searchTool, detailsTool, linkTool, guidesTool, guideTool];
