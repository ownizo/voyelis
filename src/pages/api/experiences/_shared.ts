import { LOCALES, type Locale } from '../../../i18n/routes';
import { VIATOR_LANG, ViatorError } from '../../../lib/viator';

/** Page language (?lang=de) → Viator Accept-Language. */
export function langOf(p: URLSearchParams): string {
    const l = p.get('lang') ?? 'en';
    return VIATOR_LANG[(LOCALES as readonly string[]).includes(l) ? (l as Locale) : 'en'];
}

export const json = (body: unknown, status = 200, cache = 'public, max-age=300, s-maxage=900') =>
    new Response(JSON.stringify(body), {
        status,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': status === 200 ? cache : 'no-store', 'X-Robots-Tag': 'noindex' }
    });

export function failure(e: unknown, fallback: string) {
    const status = e instanceof ViatorError ? e.status : 500;
    if (status === 503) return json({ error: 'not_configured' }, 503);
    if (status === 404) return json({ error: 'not_found' }, 404);
    return json({ error: fallback }, 502);
}
