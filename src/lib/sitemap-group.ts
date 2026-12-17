/** Each canonical URL belongs to exactly one language and content-type chunk. */
export type SitemapLocale = { locale: string; guides: string; insurance: string };
export function sitemapGroup(url: string, locales: readonly SitemapLocale[]): string {
    const path = new URL(url).pathname.replace(/\/$/, '') || '/';
    const prefix = path.split('/')[1];
    const lang = locales.find((l) => l.locale !== 'en' && l.locale === prefix)
        ?? locales.find((l) => l.locale === 'en');
    if (!lang) throw new Error('No default English sitemap locale');
    const type = path.startsWith('/' + lang.guides + '/') ? 'guides'
        : path.startsWith('/' + lang.insurance + '/') ? 'products' : 'pages';
    return `${lang.locale}-${type}`;
}
