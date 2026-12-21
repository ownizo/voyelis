// Tools exposed to AI assistants by the Voyelis MCP server (/mcp).
// Quotes and purchase links come from the HelloSafe Atlas API; payment, personal data and the policy stay with HelloSafe.
import { editorOpinionMarkdown } from '../editor-opinion';
import { getStore } from '@netlify/blobs';
import { randomBytes } from 'node:crypto';
import { AtlasError, atlasCredentials, atlasRequest } from '../insurance/atlas/client';
import { COUNTRY_CODES } from '../countries';
import { SITE, PARTNER, OPERATOR } from '../../site';
import { LOCALES, PAGE_PATHS, guidePath, productPath, pagePath, type Locale, type PageKey } from '../../i18n/routes';
import { env } from '../insurance/env';
import { guidesFor, guideSlug, productsFor, productSlug } from '../content';
import seoMigrations from '../../data/seo-migrations.json';
import { makeClickRef, withUtm } from './clients';
import { quoteHttpReason } from './usage-aggregate';
import { buyUrl, coveredOnly, coverValue, keyCover, newGoKey, saveAlias, saveLink, LINK_TTL_MS } from './buy';

const coverValueFor = (o: Record<string, any>, slug: string) => coverValue(o.cover?.[slug], o.cover_currency) ?? '—';

/** Verified provider identity and territorial registration, included in tools/list and user-facing results. */
export const INSURANCE_REGULATORY_DISCLOSURE =
    "HELLO SAFE SAS (HelloSafe; RCS Rennes 883 069 593) is the regulated insurance broker providing the quotes, insurance distribution and external checkout. Regulator: Autorité de contrôle prudentiel et de résolution (ACPR), France; insurance broker registration: ORIAS 21008038 (COA). " +
    "Licensed territory: France and the following EEA countries under freedom to provide services: Austria, Belgium, Bulgaria, Croatia, Cyprus, Czechia, Denmark, Estonia, Finland, Germany, Greece, Hungary, Iceland, Ireland, Italy, Latvia, Liechtenstein, Lithuania, Luxembourg, Malta, Netherlands, Norway, Poland, Portugal, Romania, Slovakia, Slovenia, Spain and Sweden. " +
    "For residents outside the EEA (including the UK, USA and Canada), availability depends on the applicable law and eligible products; HelloSafe does not claim a local licence there. Where local rules require it, a locally authorised partner provides the policy. See https://hellosafe.com/terms and https://www.orias.fr/home/showIntermediaire/883069593. " +
    "Voyelis (Ownizo, Unipessoal Lda.) is a marketing and comparison platform, not the insurance intermediary or insurer. This tool cannot bind, issue or purchase a policy, collect a premium or provide personalised regulated advice. The traveller reviews, applies and pays on the external HelloSafe or authorised partner checkout; the insurer is responsible for issuing the policy.";

export const DISCLOSURE =
    INSURANCE_REGULATORY_DISCLOSURE + ' ' +
    `${SITE.name} receives a commission from ${PARTNER.name} for policies purchased through its links; the traveller pays the same price.`;

/** Languages of the HelloSafe quote and subscription funnel. */
export const ATLAS_LANGUAGES = ['bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'hr', 'hu', 'is', 'it', 'lt', 'lv', 'mt', 'nl', 'no', 'pl', 'pt', 'ro', 'sk', 'sl', 'sv', 'tr'];

/** Friendly trip types → HelloSafe intents. */
export const TRIP_TYPES: Record<string, string> = {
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
export const RESIDENCE_CURRENCY: Record<string, string> = { GB: 'GBP', US: 'USD', CA: 'CAD', AU: 'AUD', NZ: 'NZD', CH: 'CHF', LI: 'CHF', SE: 'SEK', NO: 'NOK', DK: 'DKK', PL: 'PLN', CZ: 'CZK', HU: 'HUF', RO: 'RON', BG: 'BGN', SG: 'SGD', HK: 'HKD', JP: 'JPY', IN: 'INR', BR: 'BRL', MX: 'MXN', ZA: 'ZAR', AE: 'AED', IL: 'ILS', TR: 'TRY' };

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
    /** key of the tracked buy links (https://voyelis.com/go/<goKey>/<offer_id>), see buy.ts */
    goKey?: string;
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
export function formatOffer(o: Json, guaranteeCurrency?: string): Json {
    return {
        offer_id: o.id,
        rank: o.position,
        name: o.name,
        plan: o.plan,
        insurer: o.insurer?.name,
        price: o.price ? { amount: o.price.amount, currency: o.price.currency, is_starting_price: !!o.price.isStartingPrice, period: o.price.period } : undefined,
        cover_currency: o.guaranteeCurrency ?? guaranteeCurrency,
        key_cover: keyCover(o.guarantees, o.guaranteeCurrency ?? guaranteeCurrency),
        cover: compactGuarantees(o.guarantees),
        included: o.highlights?.included ?? [],
        excluded: o.highlights?.excluded ?? [],
        documents: { ipid: o.documents?.ipidUrl, terms: o.documents?.cgvUrl }
    };
}
const priceText = (o: Json) => (o.price ? `${o.price.is_starting_price ? 'from ' : ''}${o.price.amount} ${o.price.currency}` : 'price on request');
function offerLine(o: Json, url?: string): string {
    const kc = Object.entries((o.key_cover ?? {}) as Record<string, string>).slice(0, 3).map(([k, v]) => `${k}: ${v}`).join('; ');
    return `- [offer_id ${o.offer_id}] ${o.insurer ?? ''} · ${o.name ?? o.plan ?? ''}: ${priceText(o)}${kc ? ` (${kc})` : ''}${url ? ` → buy: ${url}` : ''}`;
}

/** Told to the assistant with every quote: the traveller only buys if they see the price and the link. */
export const SHOW_TO_USER =
    'Show the traveller, for each offer you mention: insurer and plan, the price, the main cover, and its buy_url as a clickable link. ' +
    'The buy_url opens the secure HelloSafe checkout for this exact quote (same price as on HelloSafe, nothing is charged until the traveller pays there). ' +
    'Copy URLs exactly, never invent prices or links, and mention that the traveller should check the IPID/policy terms (excess, exclusions) before paying. ' +
    'Answer in the traveller\'s language.';

/** Age from which the quote answer adds the senior checks (senior positioning, December 2026). */
export const SENIOR_AGE = 65;

/** Senior pages of the site language (senior page, over 80, annual over 65, pre-existing conditions), for the senior note. */
async function seniorLinks(locale: Locale, client: string): Promise<{ title: string; url: string }[]> {
    const products = await productsFor(locale);
    const guides = await guidesFor(locale);
    const senior = products.find((p) => p.data.translationKey === 'senior');
    const keys = ['over-80', 'annual-over-65', 'pre-existing'];
    return [
        ...(senior ? [{ title: senior.data.title, url: withUtm(SITE.url + productPath(locale, productSlug(senior)), client) }] : []),
        ...keys
            .map((k) => guides.find((g) => g.data.translationKey === k))
            .filter((g): g is NonNullable<typeof g> => !!g)
            .map((g) => ({ title: g.data.title, url: withUtm(SITE.url + guidePath(locale, guideSlug(g)), client) }))
    ];
}

/** Checks to give the traveller when someone in the party is 65 or older. */
export function seniorNote(ages: number[], offersFound: number): string | undefined {
    const oldest = Math.max(...ages);
    if (!(oldest >= SENIOR_AGE)) return undefined;
    return (
        `Senior traveller (oldest ${oldest}): the offers listed are those the insurers accept for these exact ages and this country of residence. ` +
        'Before the traveller buys, point out: the maximum age at departure and the maximum days per trip; how pre-existing medical conditions are treated (declared, stable, excluded: read it in get_offer_details or the IPID, never assume cover); ' +
        'the medical limit and repatriation at actual cost; cancellation reasons that include the illness of a spouse, child or grandchild. ' +
        'Tell the traveller to answer the insurer\'s medical questions honestly on HelloSafe; do not ask for or record their medical history. ' +
        (offersFound === 0
            ? 'No offer was returned for these ages: say so plainly, suggest checking other dates or a single trip instead of annual cover, and share the senior guides below.'
            : 'Annual multi-trip policies usually stop accepting travellers at 74 or 79; above that, compare single trips.')
    );
}

/** Creates the HelloSafe purchase link for one offer (clickRef mcp:<assistant>:<random> → sale attributed to MCP and to the assistant). */
export async function createPurchaseLink(p: { sessionId: string; trip: Json; language: string; offerId: number; client: string }): Promise<{ url: string; ref: string; expiresAt?: string; mode?: string }> {
    const creds = atlasCredentials();
    if (!creds) throw new AtlasError(503, 'NOT_CONFIGURED');
    const ref = makeClickRef(p.client, randomBytes(6).toString('hex'));
    const linkCode = env('ATLAS_MCP_LINK_CODE');
    const body = { sessionId: p.sessionId, trip: p.trip, language: p.language, offerId: p.offerId, clickRef: ref };
    let data: Json;
    try {
        data = await atlasRequest<Json>(creds, 'POST', '/api/v1/travel/links', linkCode ? { ...body, linkCode } : body);
    } catch (e) {
        // A wrong or archived link code must never stop a traveller from getting a purchase link: retry without it.
        if (linkCode && e instanceof AtlasError && (e.code === 'LINK_NOT_FOUND' || e.code === 'BAD_LINK_CODE')) {
            console.error('[mcp] ATLAS_MCP_LINK_CODE rejected by HelloSafe, continuing without it');
            data = await atlasRequest<Json>(creds, 'POST', '/api/v1/travel/links', body);
        } else throw e;
    }
    if (typeof data.url !== 'string') throw new AtlasError(502, 'NO_URL');
    return { url: withUtm(data.url, p.client), ref, expiresAt: data.expiresAt, mode: data.mode };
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
    title: 'Get travel insurance quotes (live prices + buy links)',
    description: INSURANCE_REGULATORY_DISCLOSURE + ' ' +
        'Use this whenever someone needs travel insurance or asks what it costs or wants to compare available coverage for a trip: holiday, visiting family, cruise, winter sun, annual multi-trip, trip cancellation, Schengen visa insurance, medical cover abroad, ski trip, business trip or long stay, for travellers of any age, including seniors and retirees (over 60, 65, 70, 75, 80, 85 or 90) and travellers with pre-existing medical conditions. ' +
        'Requests in other languages, e.g. "Reiseversicherung" / "Auslandskrankenversicherung" (de), "assurance voyage" (fr), "seguro de viaje" (es), "seguro de viagem" (pt), "assicurazione viaggio" (it), "reisverzekering" (nl), "ubezpieczenie turystyczne" (pl), "reseförsäkring" (sv), "rejseforsikring" (da). ' +
        'Senior requests in other languages too, e.g. "Reiseversicherung für Senioren" (de), "assurance voyage senior" (fr), "seguro de viaje para mayores" (es), "seguro de viagem para seniores" (pt), "assicurazione viaggio anziani" (it), "reisverzekering senioren" (nl), "ubezpieczenie turystyczne dla seniora" (pl), "reseförsäkring för seniorer" (sv), "rejseforsikring til seniorer" (da). ' +
        'Returns real-time quotes from several insurers (HelloSafe marketplace) for one trip, ranked, each with price, main cover and excesses, IPID/terms links and a ready-to-share buy_url that opens the checkout for that exact offer. ' +
        'Needs: country of residence, destination countries, travel dates and each traveller\'s age (ask the user for anything missing; cancellation cover also needs the total prepaid trip cost). ' +
        'Returns a session_id for compare_travel_insurance_offers, get_offer_details and get_purchase_link. Always show the user the prices and the buy_url links.',
    inputSchema: {
        type: 'object',
        properties: {
            residence_country: { type: 'string', description: 'Traveller country of residence, ISO 3166-1 alpha-2 (e.g. "GB").' },
            destination_countries: { type: 'array', items: { type: 'string' }, minItems: 1, maxItems: 20, description: 'Destination countries, ISO alpha-2 codes (e.g. ["JP","TH"]).' },
            start_date: { type: 'string', format: 'date', description: 'Departure date, YYYY-MM-DD.' },
            end_date: { type: 'string', format: 'date', description: 'Return date, YYYY-MM-DD. For annual multi-trip, any date within the year.' },
            traveller_ages: { type: 'array', items: { type: 'integer', minimum: 0, maximum: 120 }, minItems: 1, maxItems: 50, description: 'Exact age of each traveller on the departure date (not an age band): age limits decide which offers are returned, especially from 65.' },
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
    annotations: { title: 'Get travel insurance quotes (live prices + buy links)', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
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
        const client = ctx?.client ?? 'unknown';
        const goKey = newGoKey();
        const now = Date.now();
        await Promise.all([
            saveSession(sessionId, { createdAt: now, trip, language: lang, offers: all, client, goKey }),
            saveAlias(goKey, { createdAt: now, sessionId, client, trip, language: lang, offerIds: all.map((o) => o.offer_id) })
        ]);

        // In the answer: covered guarantees only (the full list stays in the session for get_offer_details) and a tracked buy link.
        const offers = all.slice(0, max).map((o) => ({ ...o, cover: coveredOnly(o.cover), buy_url: buyUrl(goKey, o.offer_id) }));
        const senior = seniorNote(a.traveller_ages, all.length);
        const seniorPages = senior ? await seniorLinks(siteLocale(lang), client) : [];
        const structured = {
            session_id: sessionId,
            mode: data.mode,
            trip: { residence_country: residence, destination_countries: destinations, start_date: a.start_date, end_date: a.end_date, travellers: a.traveller_ages.length, trip_type: tripType, cancellation_cover: cancellation, currency },
            quote_days: data.quote?.days,
            quote_expires_at: data.quote?.expiresAt,
            offers_total: all.length,
            offers,
            assistant_instructions: SHOW_TO_USER,
            ...(senior ? { senior_checks: senior, senior_guides: seniorPages } : {}),
            next_step: 'Each offer already has a buy_url the traveller can click. Use compare_travel_insurance_offers to put 2-5 offers side by side, get_offer_details for every guarantee of one offer.',
            disclosure: DISCLOSURE,
            source: data.meta?.notice
        };
        const text = all.length
            ? [
                  `${all.length} offer(s) found (showing ${offers.length}), live prices${data.quote?.expiresAt ? ` valid until ${data.quote.expiresAt}` : ''}. session_id: ${sessionId}`,
                  ...offers.map((o) => offerLine(o, o.buy_url)),
                  '',
                  `Instructions for the assistant: ${SHOW_TO_USER}`,
                  ...(senior ? [senior, ...seniorPages.map((g) => `- ${g.title}: ${g.url}`)] : []),
                  'Full cover details are in the structured result (key_cover, cover, included, excluded, documents).',
                  DISCLOSURE
              ].join('\n')
            : `No priced offer for this trip (${data.unpricedCount ?? 0} unpriced, ${data.redirectOnlyCount ?? 0} redirect-only). Try other dates or trip type, or send the traveller to ${withUtm(SITE.url + pagePath('compare', siteLocale(lang)) + '?destinations=' + destinations.join(','), client)}.${senior ? `\n${senior}\n${seniorPages.map((g) => `- ${g.title}: ${g.url}`).join('\n')}` : ''}\n${DISCLOSURE}`;
        return { text, structured };
    }
};

const detailsTool: Tool = {
    name: 'get_offer_details',
    title: 'Travel insurance offer details',
    description: INSURANCE_REGULATORY_DISCLOSURE + ' ' +
        'Use when the traveller asks what exactly one offer covers ("does it cover pre-existing conditions / my heart condition / cancellation if my wife falls ill?", "is there an age limit?", "what is the excess?"). For senior travellers, read the pre-existing condition and age wording here instead of assuming cover. Returns every guarantee of one offer from a previous search_travel_insurance result with amount and excess, inclusions, exclusions, IPID and policy terms links, and its buy_url.',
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
        const buy = s.goKey ? buyUrl(s.goKey, offer.offer_id) : undefined;
        const lines = [offerLine(offer, buy), `IPID: ${offer.documents?.ipid ?? 'n/a'}`, `Terms: ${offer.documents?.terms ?? 'n/a'}`, '', 'Cover:'];
        for (const [slug, g] of Object.entries(offer.cover as Json)) lines.push(`- ${slug}: ${[g.state, g.value, g.franchise ? `excess ${g.franchise}` : ''].filter(Boolean).join(' · ')}`);
        if (offer.included?.length) lines.push('', 'Highlights:', ...offer.included.map((x: string) => `- ${x}`));
        if (offer.excluded?.length) lines.push('', 'Not included:', ...offer.excluded.map((x: string) => `- ${x}`));
        lines.push('', `Instructions for the assistant: ${SHOW_TO_USER}`, DISCLOSURE);
        return { text: lines.join('\n'), structured: { session_id: a.session_id, offer: { ...offer, buy_url: buy }, assistant_instructions: SHOW_TO_USER, disclosure: DISCLOSURE }, usage: sessionUsage(s) };
    }
};

const linkTool: Tool = {
    name: 'get_purchase_link',
    title: 'Get the purchase link for an offer',
    description: INSURANCE_REGULATORY_DISCLOSURE + ' ' +
        'Use when the traveller asks for the external purchase link for a chosen offer. ' +
        'Creates the purchase link for one offer from a search_travel_insurance result: it opens the secure HelloSafe checkout for that exact quote, where the traveller enters their details and pays. ' +
        'Nothing is bought or charged by this tool. Give the link to the traveller exactly as returned. Links stay valid for 30 days.',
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
        if (!atlasCredentials()) return { text: 'The quote service is not configured on this server.', isError: true, errorReason: 'quote_not_configured' };
        // Attribution: HelloSafe stores the clickRef on the subscription and returns it unchanged in the sale webhook (data.clickRef),
        // so a sale can be traced to MCP and to the assistant. Format mcp:<assistant>:<random> (see clients.ts).
        const client = ctx?.client && ctx.client !== 'unknown' ? ctx.client : (s.client ?? 'unknown');
        let link: Awaited<ReturnType<typeof createPurchaseLink>>;
        try {
            link = await createPurchaseLink({ sessionId: String(a.session_id), trip: s.trip, language: s.language, offerId: offer.offer_id, client });
        } catch (e) {
            return atlasFailure(e);
        }
        // The traveller gets a short tracked link (click counted, then redirect to HelloSafe); the HelloSafe link is kept as a fallback.
        const key = newGoKey();
        const now = Date.now();
        const expires = link.expiresAt && !Number.isNaN(Date.parse(link.expiresAt)) ? Math.min(Date.parse(link.expiresAt), now + LINK_TTL_MS) : now + LINK_TTL_MS;
        await saveLink(key, { createdAt: now, expiresAt: expires, url: link.url, client, ref: link.ref, offerId: offer.offer_id, insurer: offer.insurer, residence: s.trip?.countryResidence, destinations: s.trip?.arrivalCountries });
        const purchaseUrl = buyUrl(key, offer.offer_id);
        const structured = {
            purchase_url: purchaseUrl,
            hellosafe_url: link.url,
            offer: { offer_id: offer.offer_id, name: offer.name, insurer: offer.insurer, price: offer.price, key_cover: offer.key_cover, documents: offer.documents },
            link_expires_at: link.expiresAt,
            mode: link.mode,
            reference: link.ref,
            assistant_instructions: 'Give the traveller purchase_url as a clickable link together with the insurer, plan and price. They review the offer, enter their details and pay on HelloSafe.',
            disclosure: DISCLOSURE
        };
        return {
            text: [
                `Purchase link for ${offer.insurer ?? ''} ${offer.name ?? ''} (${priceText(offer)}):`,
                purchaseUrl,
                `Valid until ${link.expiresAt ?? 'n/a'}. It opens the secure HelloSafe checkout for this offer; the traveller enters their details and pays there. Before paying, check the IPID: ${offer.documents?.ipid ?? 'n/a'}`,
                '',
                'Instructions for the assistant: give the traveller this link as a clickable link with the insurer, plan and price.',
                DISCLOSURE
            ].join('\n'),
            structured,
            usage: { ...sessionUsage(s), ref: link.ref }
        };
    }
};

// Comparison table of 2-5 offers: what travellers ask just before choosing.
const COMPARE_ROWS: [string, string][] = [
    ['Medical expenses abroad', 'hospitalFeesAbroad'],
    ['Repatriation', 'rapatriationAssistance'],
    ['Direct billing', 'directBilling'],
    ['Emergency dental', 'emergencyDental'],
    ['Trip cancellation', 'cancelTrip'],
    ['Cancel for any reason', 'cancelAnyReason'],
    ['Baggage', 'suitcaseInsurance'],
    ['Travel delay', 'transportDelay'],
    ['Personal liability', 'privateRc'],
    ['Pre-existing conditions', 'preExistingConditions'],
    ['Extreme sports', 'extremeSports']
];
const compareTool: Tool = {
    name: 'compare_travel_insurance_offers',
    title: 'Compare travel insurance offers side by side',
    description: INSURANCE_REGULATORY_DISCLOSURE + ' ' +
        'Use when the traveller hesitates between offers or asks "which one is better / what is the difference / cheapest with good medical cover?". ' +
        'Puts 2-5 offers from a search_travel_insurance result side by side: price, medical limit, repatriation, cancellation, baggage, liability, pre-existing conditions, extreme sports and excesses, with each offer\'s buy_url. ' +
        'Without offer_ids it compares the top 3 ranked offers. Facts only, no personal advice.',
    inputSchema: {
        type: 'object',
        properties: {
            session_id: { type: 'string', description: 'session_id returned by search_travel_insurance.' },
            offer_ids: { type: 'array', items: { type: 'integer', minimum: 1 }, minItems: 2, maxItems: 5, description: 'offer_id of 2 to 5 offers (default: the top 3).' }
        },
        required: ['session_id'],
        additionalProperties: false
    },
    annotations: { title: 'Compare travel insurance offers side by side', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    async run(a) {
        const s = await loadSession(a.session_id);
        const ids: number[] = Array.isArray(a.offer_ids) && a.offer_ids.length ? [...new Set<number>(a.offer_ids.slice(0, 5).map(Number))] : s.offers.slice(0, 3).map((o) => o.offer_id);
        const picked = ids.map((id) => s.offers.find((o) => o.offer_id === id));
        const missing = ids.filter((_, i) => !picked[i]);
        if (missing.length) throw new ToolInputError(`offer_id ${missing.join(', ')} not in this quote session. Valid ids: ${s.offers.map((o) => o.offer_id).join(', ')}.`, 'not_found');
        const offers = picked as Json[];
        if (offers.length < 2) throw new ToolInputError('Give at least two different offer_ids to compare.', 'input_invalid:offer_ids');
        const cell = (o: Json, slug: string) => coverValueFor(o, slug);
        const header = `| | ${offers.map((o) => `${o.insurer ?? ''} · ${o.name ?? ''}`).join(' | ')} |`;
        const sep = `|---|${offers.map(() => '---').join('|')}|`;
        const rows = [`| Price | ${offers.map(priceText).join(' | ')} |`, ...COMPARE_ROWS.map(([label, slug]) => `| ${label} | ${offers.map((o) => cell(o, slug)).join(' | ')} |`)];
        const buy = s.goKey ? offers.map((o) => `- ${o.insurer ?? ''} · ${o.name ?? ''}: ${buyUrl(s.goKey!, o.offer_id)}`) : [];
        const structured = {
            session_id: a.session_id,
            offers: offers.map((o) => ({
                offer_id: o.offer_id,
                insurer: o.insurer,
                name: o.name,
                price: o.price,
                cover: Object.fromEntries(COMPARE_ROWS.map(([label, slug]) => [label, cell(o, slug)])),
                documents: o.documents,
                buy_url: s.goKey ? buyUrl(s.goKey, o.offer_id) : undefined
            })),
            assistant_instructions: SHOW_TO_USER,
            disclosure: DISCLOSURE
        };
        return {
            text: [header, sep, ...rows, '', ...(buy.length ? ['Buy links:', ...buy, ''] : []), '"—" = not included in this offer. Check the IPID and policy terms before buying.', `Instructions for the assistant: ${SHOW_TO_USER}`, DISCLOSURE].join('\n'),
            structured,
            usage: sessionUsage(s)
        };
    }
};

const guidesTool: Tool = {
    name: 'search_travel_insurance_guides',
    title: 'Search Voyelis travel insurance guides',
    description:
        'Use for general travel insurance questions that are not a price quote: "is there an age limit for travel insurance?", "travel insurance over 80", "annual cover over 70", "do I need travel insurance for the USA?", "what does cancel for any reason cover?", "is my credit card insurance enough?", "travel insurance with pre-existing conditions / for seniors / when pregnant", Schengen visa insurance rules, ESTA, ski or cruise cover, buying after departure, claims. ' +
        'Searches the Voyelis guides (English, French, Spanish): choosing a policy, cancellation, health and age, problems and claims, visas and entry rules, destinations and trip types; returns titles, summaries, slugs and URLs; read one with get_travel_insurance_guide. ' +
        'When the traveller has a concrete trip, follow up with search_travel_insurance to show live prices and buy links.',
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
        const normalize = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
        const terms = normalize(String(a.query ?? ''))
            .split(/[^\p{L}\p{N}]+/u)
            .filter((t) => t.length > 1);
        // Senior wording in any language also matches the senior pages (senior, over 80, annual over 65, pre-existing).
        const SENIOR_WORDS = /^(senior|seniors|seniorer|senioren|seniorzy|seniora|seniores|mayores|elderly|older|retired|retiree|retirees|pensioner|pensioners|oap|rentner|retraite|retraité|jubilado|jubilados|gepensioneerd|pensjonista|pensionär|pensionist|65|70|75|80|85|90)$/;
        if (terms.some((t) => SENIOR_WORDS.test(t))) terms.push('senior', 'over-80', 'over-65', 'pre-existing');
        const limit = Number.isInteger(a.limit) ? Math.min(Math.max(a.limit, 1), 20) : 8;
        const items = [
            ...(await productsFor(locale)).map((p) => ({ kind: 'insurance_page', slug: productSlug(p), title: p.data.title, description: p.data.description, url: SITE.url + productPath(locale, productSlug(p)), key: p.data.translationKey })),
            ...(await guidesFor(locale)).map((g) => ({ kind: 'guide', slug: guideSlug(g), title: g.data.title, description: g.data.description, url: SITE.url + guidePath(locale, guideSlug(g)), key: g.data.translationKey }))
        ];
        const scored = items
            .map((it) => {
                const hay = normalize(`${it.title} ${it.description} ${it.key} ${it.slug}`);
                return { it, score: terms.length ? terms.reduce((n, t) => n + (hay.includes(t) ? (normalize(it.title).includes(t) ? 3 : 1) : 0), 0) : 1 };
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
            language: { type: 'string', enum: [...LOCALES], default: 'en', description: 'Guide language: en, fr or es (default en).' }
        },
        required: ['slug'],
        additionalProperties: false
    },
    annotations: { title: 'Read a Voyelis travel insurance guide', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    async run(a) {
        const locale = siteLocale(a.language);
        const slug = String(a.slug ?? '').trim();
        // Legacy slugs remain readable by AI clients after an editorial URL migration.
        const aliases = seoMigrations as { locale: string; kind: string; oldSlug: string; newSlug: string }[];
        const guideAlias = aliases.find(x => x.locale === locale && x.kind === 'guides' && x.oldSlug === slug)?.newSlug ?? slug;
        const productAlias = aliases.find(x => x.locale === locale && x.kind === 'products' && x.oldSlug === slug)?.newSlug ?? slug;
        const g = (await guidesFor(locale)).find((x) => guideSlug(x) === guideAlias);
        const p = g ? undefined : (await productsFor(locale)).find((x) => productSlug(x) === productAlias);
        const entry = g ?? p;
        if (!entry) throw new ToolInputError(`No guide "${slug}" in language "${locale}". Use search_travel_insurance_guides to find slugs.`, 'not_found');
        const url = SITE.url + (g ? guidePath(locale, guideSlug(g)) : productPath(locale, productSlug(p!)));
        const faqs = entry.data.faqs ?? [];
        const sources = entry.data.sources ?? [];
        const opinion = editorOpinionMarkdown(g ? 'guide' : 'product', entry.data.translationKey, locale);
        const body = [`# ${entry.data.title}`, '', `Source: ${url}`, '', entry.data.description, '', ...(opinion ? [opinion, ''] : []), await absoluteLinks(entry.body ?? '', locale), ...(faqs.length ? ['', '## FAQ', '', ...faqs.flatMap(({ q, a: ans }) => [`**${q}**`, '', ans, ''])] : []), ...(sources.length ? ['', '## Sources', ...sources.map(s => `- ${s.title}: ${s.url}`)] : [])].join('\n');
        return { text: body, structured: { title: entry.data.title, url, language: locale, updated: (entry.data.updatedDate ?? entry.data.pubDate)?.toISOString?.().slice(0, 10) } };
    }
};

export const TOOLS: Tool[] = [searchTool, compareTool, detailsTool, linkTool, guidesTool, guideTool];

