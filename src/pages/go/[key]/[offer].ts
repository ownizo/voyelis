import type { APIRoute } from 'astro';
import { SITE } from '../../../site';
import { pagePath } from '../../../i18n/routes';
import { isBot, isGoKey, loadAlias, loadLink, saveLink, LINK_TTL_MS } from '../../../lib/mcp/buy';
import { createPurchaseLink } from '../../../lib/mcp/tools';
import { recordUsage } from '../../../lib/mcp/usage';
import { withUtm } from '../../../lib/mcp/clients';
import { sendGa4McpClick } from '../../../lib/insurance/ga4';

export const prerender = false;

/**
 * Tracked buy link given to AI assistants by the MCP server: https://voyelis.com/go/<key>/<offer_id>
 * 1. counts the click (usage store, event "buy_click", read with GET /api/mcp-stats — public, counts only)
 * 2. creates (or reuses) the HelloSafe purchase link for that quote, with clickRef mcp:<assistant>:<random> so the sale is attributed
 * 3. redirects (302) to the HelloSafe checkout. If the quote has expired, redirects to the Voyelis comparator instead.
 * Link previews and crawlers are redirected without being counted and without creating HelloSafe links.
 */
const HEADERS = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'no-referrer' };
const redirect = (to: string) => new Response(null, { status: 302, headers: { ...HEADERS, Location: to } });

export const GET: APIRoute = async ({ params, request }) => {
    const key = params.key;
    const offerId = Number(params.offer);
    const fallback = (client = 'unknown', destinations?: string[]) => withUtm(`${SITE.url}${pagePath('compare', 'en')}${destinations?.length ? `?destinations=${destinations.join(',')}` : ''}`, client);
    if (!isGoKey(key) || !Number.isInteger(offerId) || offerId < 1) return redirect(fallback());
    const bot = isBot(request.headers.get('user-agent'));
    const count = async (client: string, ok: boolean, extra: { ref?: string; r?: string; to?: string[] } = {}) => {
        if (bot) return;
        await Promise.all([recordUsage({ t: 'buy_click', c: client, ok, ...extra }), sendGa4McpClick({ client, linked: !!extra.ref, residence: extra.r })]);
    };

    // 1) link already created (by get_purchase_link or an earlier click)
    const link = await loadLink(key, offerId);
    if (link) {
        await count(link.client, true, { ref: link.ref, r: link.residence, to: link.destinations });
        return redirect(link.url);
    }
    // 2) offer from a search result: create the HelloSafe link now
    const alias = await loadAlias(key);
    if (!alias || !alias.offerIds.includes(offerId)) {
        await count('unknown', true);
        return redirect(fallback());
    }
    if (bot) return redirect(fallback(alias.client, alias.trip?.arrivalCountries));
    try {
        const made = await createPurchaseLink({ sessionId: alias.sessionId, trip: alias.trip, language: alias.language, offerId, client: alias.client });
        const now = Date.now();
        const expiresAt = made.expiresAt && !Number.isNaN(Date.parse(made.expiresAt)) ? Math.min(Date.parse(made.expiresAt), now + LINK_TTL_MS) : now + LINK_TTL_MS;
        await saveLink(key, { createdAt: now, expiresAt, url: made.url, client: alias.client, ref: made.ref, offerId, residence: alias.trip?.countryResidence, destinations: alias.trip?.arrivalCountries });
        await count(alias.client, true, { ref: made.ref, r: alias.trip?.countryResidence, to: alias.trip?.arrivalCountries });
        return redirect(made.url);
    } catch (e) {
        console.error('[go] purchase link failed', (e as Error).message);
        await count(alias.client, true, { r: alias.trip?.countryResidence, to: alias.trip?.arrivalCountries });
        return redirect(fallback(alias.client, alias.trip?.arrivalCountries));
    }
};

export const HEAD: APIRoute = () => new Response(null, { status: 302, headers: { ...HEADERS, Location: `${SITE.url}/compare` } });
