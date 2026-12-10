// Tracked "buy" links for offers returned by the MCP server.
//
// Every quote returned to an AI assistant carries a short link https://voyelis.com/go/<key>/<offer_id>.
// When the traveller clicks it, /go/[key]/[offer].ts counts the click (Netlify Blobs, usage store, event "buy_click"),
// creates the HelloSafe purchase link for that exact quote (clickRef mcp:<assistant>:<random>, so the sale is attributed)
// and redirects to the HelloSafe subscription page. Short links are easier for assistants to copy without mangling.
//
// Storage (same Blobs store as the quote sessions, "voyelis-mcp-quotes"):
//   go_<key>            trip parameters needed to create the link, deleted after 6 hours like the quote session
//   ln_<key>_<offer>    the HelloSafe link once created (URL, assistant, clickRef; no trip data), kept until it expires (30 days)
// Both are deleted by netlify/functions/prune-mcp-quotes.mts.
import { getStore } from '@netlify/blobs';
import { randomBytes } from 'node:crypto';
import { SITE } from '../../site';

export const QUOTES_STORE = 'voyelis-mcp-quotes';
export const GO_TTL_MS = 6 * 60 * 60 * 1000;
export const LINK_TTL_MS = 30 * 24 * 60 * 60 * 1000;

const store = () => getStore({ name: QUOTES_STORE, consistency: 'strong' });

export interface GoAlias {
    createdAt: number;
    sessionId: string;
    client: string;
    trip: Record<string, any>;
    language: string;
    /** offer ids that may be bought through this alias */
    offerIds: number[];
}
export interface GoLink {
    createdAt: number;
    expiresAt: number;
    url: string;
    client: string;
    ref: string;
    offerId: number;
    insurer?: string;
    residence?: string;
    destinations?: string[];
}

/** 10 lowercase alphanumeric characters. */
export function newGoKey(): string {
    const alphabet = 'abcdefghijkmnpqrstuvwxyz23456789';
    return Array.from(randomBytes(10), (b) => alphabet[b % alphabet.length]).join('');
}
export const isGoKey = (k: unknown): k is string => typeof k === 'string' && /^[a-z0-9]{10}$/.test(k);
export const buyUrl = (key: string, offerId: number | string) => `${SITE.url}/go/${key}/${offerId}`;

async function safe<T>(p: Promise<T>, fallback: T): Promise<T> {
    try {
        return await p;
    } catch (e) {
        console.error('[mcp] buy-link store unavailable', (e as Error).message);
        return fallback;
    }
}

export const saveAlias = (key: string, a: GoAlias) => safe(store().setJSON(`go_${key}`, a), undefined);
export async function loadAlias(key: string): Promise<GoAlias | null> {
    const a = (await safe(store().get(`go_${key}`, { type: 'json' }), null)) as GoAlias | null;
    return a && Date.now() - a.createdAt <= GO_TTL_MS ? a : null;
}
export const saveLink = (key: string, l: GoLink) => safe(store().setJSON(`ln_${key}_${l.offerId}`, l), undefined);
export async function loadLink(key: string, offerId: number): Promise<GoLink | null> {
    const l = (await safe(store().get(`ln_${key}_${offerId}`, { type: 'json' }), null)) as GoLink | null;
    return l && Date.now() < l.expiresAt ? l : null;
}

// ---------- readable cover summary ----------
/** HelloSafe guarantee slugs → short English labels, in the order assistants should mention them. */
export const KEY_COVER: [string, string][] = [
    ['hospitalFeesAbroad', 'Medical expenses abroad'],
    ['rapatriationAssistance', 'Repatriation / medical evacuation'],
    ['directBilling', 'Direct billing with hospitals'],
    ['assistance247', '24/7 assistance'],
    ['emergencyDental', 'Emergency dental'],
    ['cancelTrip', 'Trip cancellation'],
    ['cancelAnyReason', 'Cancel for any reason'],
    ['stayInterruption', 'Trip interruption'],
    ['suitcaseInsurance', 'Baggage'],
    ['transportDelay', 'Travel delay'],
    ['privateRc', 'Personal liability'],
    ['legalAssistance', 'Legal assistance'],
    ['preExistingConditions', 'Pre-existing conditions'],
    ['pregnancyCover', 'Pregnancy'],
    ['extremeSports', 'Extreme / adventure sports'],
    ['schengenCertificate', 'Schengen visa certificate'],
    ['teleconsultation', 'Teleconsultation']
];

const fmt = (n: unknown) => (typeof n === 'number' ? n.toLocaleString('en-US') : String(n));
/** "300,000 EUR (excess 50)", "included", "actual costs"… or undefined when not covered. */
export function coverValue(g: any, currency?: string): string | undefined {
    if (!g || typeof g !== 'object') return undefined;
    const state = String(g.state ?? '');
    if (!state || state === 'not_available' || state === 'not_covered' || state === 'excluded') return undefined;
    let v: string;
    if (state === 'value' && g.value != null) v = typeof g.value === 'number' ? `${fmt(g.value)}${currency ? ` ${currency}` : ''}` : String(g.value);
    else v = state.replace(/_/g, ' ');
    if (g.franchise != null && g.franchise !== '' && g.franchise !== 0) v += ` (excess ${fmt(g.franchise)}${typeof g.franchise === 'number' && currency ? ` ${currency}` : ''})`;
    return v;
}
/** Main guarantees with readable labels, skipping what the offer does not cover. */
export function keyCover(cover: Record<string, any> | undefined, currency?: string): Record<string, string> {
    const out: Record<string, string> = {};
    for (const [slug, label] of KEY_COVER) {
        const v = coverValue(cover?.[slug], currency);
        if (v) out[label] = v;
    }
    return out;
}
/** Removes guarantees marked not_available (they are most of the list and only add noise for assistants). */
export function coveredOnly(cover: Record<string, any> | undefined): Record<string, any> {
    return Object.fromEntries(Object.entries(cover ?? {}).filter(([, g]) => g && g.state && g.state !== 'not_available'));
}

/** Link previews, crawlers and scripts: they get the redirect but are not counted and do not create HelloSafe links. */
export const isBot = (ua: string | null) => !ua || /bot|crawl|chatgpt-user|claude-user|oai-|perplexity|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|slack|skype|embedly|headless|curl|wget|python|node-fetch|axios|go-http|java\/|httpclient|okhttp|monitor|uptime|lighthouse/i.test(ua);
