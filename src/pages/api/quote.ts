import type { APIRoute } from 'astro';
import { AtlasError } from '../../lib/insurance/atlas/client';
import { QuoteInputError, webQuote } from '../../lib/insurance/web-quotes';

export const prerender = false;

/**
 * Live travel insurance offers for the website comparator (src/components/QuoteForm.astro), from the HelloSafe Atlas API.
 *   POST /api/quote  { residence, destinations[], start, end, ages[], purpose?, cancellation?, tripCost?, extreme?, lang }
 *   → { key, expiresAt, currency, offers[] }   |   400 { error: 'invalid', field }   |   502/503 { error }
 * Trip parameters only: no name, email or other personal data.
 */
const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });

export const POST: APIRoute = async ({ request }) => {
    let input: unknown;
    try {
        input = await request.json();
    } catch {
        return json({ error: 'invalid', field: 'body' }, 400);
    }
    try {
        return json(await webQuote((input ?? {}) as Record<string, unknown>));
    } catch (e) {
        if (e instanceof QuoteInputError) return json({ error: 'invalid', field: e.field }, 400);
        if (e instanceof AtlasError) {
            console.error('[quote] atlas', e.status, e.code, e.detail);
            if (e.status === 400) return json({ error: 'invalid', field: 'trip' }, 400);
            return json({ error: e.status === 429 ? 'busy' : 'unavailable' }, e.status === 503 ? 503 : 502);
        }
        console.error('[quote] unexpected', e);
        return json({ error: 'unavailable' }, 502);
    }
};
