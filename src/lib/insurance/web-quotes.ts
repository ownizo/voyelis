// Quotes and checkout for the website comparator (src/components/QuoteForm.astro), through the HelloSafe Atlas API.
//
// 1. POST /api/quote    → live offers for one trip, shown in Voyelis' own design. The trip parameters are kept for 6 hours
//                          under a random key (Netlify Blobs, same store and pruning as the MCP buy links, see ../mcp/buy.ts).
// 2. POST /api/checkout → creates the HelloSafe purchase link for the chosen offer (clickRef web:<locale>:<random>, so the sale
//                          is attributed to the website) and returns it with embed=1, to open in a window on the same page.
// No personal data passes through Voyelis: the traveller enters their details and pays on the HelloSafe checkout.
import { randomBytes } from 'node:crypto';
import { AtlasError, atlasCredentials, atlasRequest } from './atlas/client';
import { env } from './env';
import { COUNTRY_CODES } from '../countries';
import { ATLAS_LANGUAGES, RESIDENCE_CURRENCY, TRIP_TYPES, formatOffer } from '../mcp/tools';
import { LINK_TTL_MS, loadAlias, loadLink, newGoKey, saveAlias, saveLink } from '../mcp/buy';

type Json = Record<string, any>;

/** Site trip purposes (content front matter, ?purpose=) → Atlas trip types used by the MCP tools. */
export const PURPOSE_TRIP_TYPE: Record<string, string> = {
    leisure: 'holiday',
    business: 'business',
    annual: 'annual_multi_trip',
    schengen: 'schengen_visa',
    cancellation: 'cancellation_only',
    study: 'study_internship',
    'working-holiday': 'working_holiday',
    cruise: 'cruise',
    nomad: 'digital_nomad',
    expat: 'expat',
    'au-pair': 'au_pair',
    humanitarian: 'humanitarian'
};

/** Guarantees shown on each result card, in this order (labels are translated in src/i18n/quote.ts). */
export const CARD_COVER = ['hospitalFeesAbroad', 'rapatriationAssistance', 'cancelTrip', 'suitcaseInsurance', 'privateRc'] as const;

export class QuoteInputError extends Error {
    constructor(public readonly field: string) {
        super(`invalid ${field}`);
    }
}

const isDate = (s: unknown): s is string => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
const code = (v: unknown) => (typeof v === 'string' ? v.trim().toUpperCase() : '');

export interface WebQuoteInput {
    residence: string;
    destinations: string[];
    start: string;
    end: string;
    ages: number[];
    purpose?: string;
    cancellation?: boolean;
    tripCost?: number;
    extreme?: boolean;
    lang?: string;
}

/** Validates the form and builds the Atlas trip object. Throws QuoteInputError with the failing field. */
export function buildTrip(a: Json): { trip: Json; language: string } {
    const residence = code(a.residence);
    if (!COUNTRY_CODES.has(residence)) throw new QuoteInputError('residence');
    const destinations = [...new Set((Array.isArray(a.destinations) ? a.destinations : []).slice(0, 20).map(code))];
    if (!destinations.length || destinations.some((c) => !COUNTRY_CODES.has(c))) throw new QuoteInputError('destinations');
    const today = new Date().toISOString().slice(0, 10);
    if (!isDate(a.start) || a.start < today) throw new QuoteInputError('start');
    if (!isDate(a.end) || a.end < a.start) throw new QuoteInputError('end');
    const ages = Array.isArray(a.ages) ? a.ages.map(Number) : [];
    if (!ages.length || ages.length > 10 || ages.some((n) => !Number.isInteger(n) || n < 0 || n > 120)) throw new QuoteInputError('ages');
    const tripType = PURPOSE_TRIP_TYPE[String(a.purpose ?? '')] ?? 'holiday';
    const cancellation = !!a.cancellation || tripType === 'cancellation_only';
    const tripCost = Number(a.tripCost);
    if (cancellation && !(Number.isFinite(tripCost) && tripCost > 0)) throw new QuoteInputError('tripCost');
    const lang = typeof a.lang === 'string' && ATLAS_LANGUAGES.includes(a.lang) ? a.lang : 'en';
    const trip: Json = {
        intent: TRIP_TYPES[tripType],
        startDate: a.start,
        endDate: a.end,
        countryResidence: residence,
        arrivalCountries: destinations,
        travellers: ages.map((age) => ({ age })),
        currency: RESIDENCE_CURRENCY[residence] ?? 'EUR',
        shouldCoverCancellation: cancellation,
        shouldCoverExtremeSports: !!a.extreme,
        isAnnual: tripType === 'annual_multi_trip'
    };
    if (cancellation) trip.tripPrice = Math.round(tripCost);
    return { trip, language: lang };
}

/** Offer as sent to the browser: only what the result card needs. */
function cardOffer(o: Json): Json {
    const cover: Json = {};
    for (const slug of CARD_COVER) {
        const g = o.cover?.[slug];
        if (g && g.state && g.state !== 'not_available' && g.state !== 'not_covered' && g.state !== 'excluded') cover[slug] = { state: g.state, value: g.value, franchise: g.franchise };
    }
    const medical = o.cover?.hospitalFeesAbroad;
    return {
        id: o.offer_id,
        rank: o.rank,
        insurer: o.insurer,
        name: o.name ?? o.plan,
        price: o.price,
        coverCurrency: o.cover_currency,
        medical: medical?.state === 'value' && typeof medical.value === 'number' ? medical.value : medical?.state === 'actual_costs' || medical?.state === 'unlimited' ? Number.MAX_SAFE_INTEGER : 0,
        cover,
        included: (o.included ?? []).slice(0, 4),
        documents: o.documents
    };
}

export async function webQuote(input: Json) {
    const { trip, language } = buildTrip(input);
    const creds = atlasCredentials();
    if (!creds) throw new AtlasError(503, 'NOT_CONFIGURED');
    const data = await atlasRequest<Json>(creds, 'POST', '/api/v1/travel/quotes', { trip, language });
    const offers: Json[] = (data.offers ?? []).map((o: Json) => formatOffer(o)).filter((o: Json) => o.price).sort((x: Json, y: Json) => (x.rank ?? 999) - (y.rank ?? 999));
    const key = newGoKey();
    if (offers.length) await saveAlias(key, { createdAt: Date.now(), sessionId: data.sessionId, client: 'web', trip, language, offerIds: offers.map((o) => o.offer_id) });
    return { key, expiresAt: data.quote?.expiresAt ?? null, currency: trip.currency, offers: offers.map(cardOffer) };
}

/** HelloSafe checkout for one offer of a quote made on the site; null when the quote has expired (6 hours). */
export async function webCheckout(key: string, offerId: number, locale: string): Promise<{ url: string; embedUrl: string } | null> {
    const cached = await loadLink(key, offerId);
    if (cached) return { url: cached.url, embedUrl: await embedUrl(cached.url) };
    const alias = await loadAlias(key);
    if (!alias || alias.client !== 'web' || !alias.offerIds.includes(offerId)) return null;
    const creds = atlasCredentials();
    if (!creds) throw new AtlasError(503, 'NOT_CONFIGURED');
    const ref = `web:${locale.replace(/[^a-z]/g, '').slice(0, 5) || 'en'}:${randomBytes(6).toString('hex')}`;
    const linkCode = env('ATLAS_WEB_LINK_CODE');
    const body = { sessionId: alias.sessionId, trip: alias.trip, language: alias.language, offerId, clickRef: ref };
    let data: Json;
    try {
        data = await atlasRequest<Json>(creds, 'POST', '/api/v1/travel/links', linkCode ? { ...body, linkCode } : body);
    } catch (e) {
        // A wrong link code must never stop a purchase: retry without it.
        if (linkCode && e instanceof AtlasError && (e.code === 'LINK_NOT_FOUND' || e.code === 'BAD_LINK_CODE')) data = await atlasRequest<Json>(creds, 'POST', '/api/v1/travel/links', body);
        else throw e;
    }
    if (typeof data.url !== 'string') throw new AtlasError(502, 'NO_URL');
    const now = Date.now();
    const expiresAt = data.expiresAt && !Number.isNaN(Date.parse(data.expiresAt)) ? Math.min(Date.parse(data.expiresAt), now + LINK_TTL_MS) : now + LINK_TTL_MS;
    await saveLink(key, { createdAt: now, expiresAt, url: data.url, client: 'web', ref, offerId, residence: alias.trip?.countryResidence, destinations: alias.trip?.arrivalCountries });
    return { url: data.url, embedUrl: await embedUrl(data.url) };
}

/**
 * The Atlas link (atlas.hellosafe.com/r/…) counts the click and redirects to the HelloSafe checkout, dropping unknown parameters.
 * Follow the redirects here (HelloSafe hosts only) so that embed=1 reaches the checkout page itself.
 */
async function embedUrl(url: string): Promise<string> {
    let current = url;
    try {
        for (let hop = 0; hop < 4; hop++) {
            const host = new URL(current).hostname;
            if (host === 'hellosafe.com' || host.endsWith('.hellosafe.com') && host !== 'atlas.hellosafe.com') break;
            if (!host.endsWith('hellosafe.com')) return withEmbed(url);
            const res = await fetch(current, { redirect: 'manual', signal: AbortSignal.timeout(5000), headers: { 'user-agent': 'Mozilla/5.0 (Voyelis checkout)' } });
            const next = res.headers.get('location');
            if (!next || res.status < 300 || res.status >= 400) break;
            current = new URL(next, current).toString();
        }
    } catch (e) {
        console.error('[checkout] redirect not resolved', (e as Error).message);
        return withEmbed(url);
    }
    return withEmbed(current);
}

/** embed=1 makes HelloSafe hide its own header and menu, for display inside the Voyelis window. */
function withEmbed(url: string): string {
    try {
        const u = new URL(url);
        u.searchParams.set('embed', '1');
        return u.toString();
    } catch {
        return url;
    }
}
