import type { APIRoute } from 'astro';
import { isGoKey } from '../../lib/mcp/buy';
import { webCheckout } from '../../lib/insurance/web-quotes';

export const prerender = false;

/**
 * HelloSafe checkout link for an offer chosen in the website comparator, opened in a window on the same page.
 *   POST /api/checkout  { key, offerId, lang }  →  { url, embedUrl }  |  410 { error: 'expired' }  |  502 { error }
 */
const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });

export const POST: APIRoute = async ({ request }) => {
    let a: any;
    try {
        a = await request.json();
    } catch {
        return json({ error: 'invalid' }, 400);
    }
    const offerId = Number(a?.offerId);
    if (!isGoKey(a?.key) || !Number.isInteger(offerId) || offerId < 1) return json({ error: 'invalid' }, 400);
    try {
        const link = await webCheckout(a.key, offerId, typeof a.lang === 'string' ? a.lang : 'en');
        return link ? json(link) : json({ error: 'expired' }, 410);
    } catch (e) {
        console.error('[checkout]', (e as Error).message);
        return json({ error: 'unavailable' }, 502);
    }
};
