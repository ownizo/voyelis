// Clicks through to book on Viator, as sent to the backoffice (Site visits, "Tours and tickets (Viator)").
// Same fields as disordia.com: destination, origin and product. No personal data and nothing stored on the device.

/** City and product code come from the Viator link (/tours/<City>/<name>/d<id>-<code>, with an optional language);
 *  origin is the Voyelis page that led to the activities page, or "catalogue" when there was none. */
export function viatorClickData(href: string, referrer: string, currentUrl: string) {
    const m = href.match(/viator\.com\/(?:[a-z-]+\/)?tours\/([^/]+)\/[^/]+\/d\d+-([A-Za-z0-9_]+)/i);
    let destination = 'Not stated';
    if (m) {
        try {
            destination = decodeURIComponent(m[1]).replace(/-/g, ' ');
        } catch {}
    }
    let origin = 'catalogue';
    try {
        const from = new URL(referrer);
        const here = new URL(currentUrl);
        const clean = (p: string) => p.replace(/\/+$/, '') || '/';
        if (from.hostname.replace(/^www\./, '') === here.hostname.replace(/^www\./, '') && clean(from.pathname) !== clean(here.pathname)) origin = clean(from.pathname).slice(0, 120);
    } catch {}
    return { destination, origin, product: m?.[2] ?? '' };
}
