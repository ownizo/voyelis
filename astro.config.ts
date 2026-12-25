import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readdirSync, readFileSync } from 'node:fs';
import { LOCALES, LOCALE_META, PAGE_PATHS, guidePath, productPath, type Locale } from './src/i18n/routes';
import { TOOL_KEYS, ENTRY_CHECKED, toolAlternates, toolPath } from './src/i18n/tools';
import { METHODOLOGY_REVIEWED } from './src/i18n/eeat';
import { LEGAL_UPDATED } from './src/site';
import { remarkKeyLinks, rehypeContextualCta } from './src/lib/markdown';
import { isArchived } from './src/data/editorial-focus';
import { sitemapGroup } from './src/lib/sitemap-group';

const SITE = 'https://voyelis.com';

// Guides: last update (for <lastmod>) and the URL of each translation (for hreflang).
type Guide = { lang: Locale; path: string; key: string; date?: string };
const guides: Guide[] = [];
const archivedPaths = new Set<string>();
for (const [kind, toPath] of [
    ['guides', guidePath],
    ['products', productPath]
] as const) {
    for (const lang of LOCALES) {
        for (const f of readdirSync(`./src/content/${kind}/${lang}`).filter((f) => f.endsWith('.md'))) {
            const fm = readFileSync(`./src/content/${kind}/${lang}/${f}`, 'utf8');
            const translationKey = fm.match(/^translationKey:\s*['"]?([^'"\s]+)/m)?.[1] ?? f;
            if (isArchived(kind, translationKey)) archivedPaths.add(toPath(lang, f.replace(/\.md$/, '')));
            guides.push({
                lang,
                path: toPath(lang, f.replace(/\.md$/, '')),
                key: `${kind}:${fm.match(/^translationKey:\s*['"]?([^'"\s]+)/m)?.[1] ?? f}`,
                date: fm.match(/^updatedDate:\s*(\S+)/m)?.[1] ?? fm.match(/^pubDate:\s*(\S+)/m)?.[1]
            });
        }
    }
}

// Every URL → its versions in all languages (pages from src/i18n/routes.ts, guides by translationKey).
const alternates = new Map<string, { lang: string; url: string }[]>();
const abs = (path: string) => (path === '/' ? `${SITE}/` : `${SITE}${path}`);
for (const paths of Object.values(PAGE_PATHS)) {
    // A page shared by several languages (English fallback) is listed once, under its own language.
    const links = LOCALES.map((l) => ({ lang: LOCALE_META[l].htmlLang, url: abs('/' + paths[l]) })).filter((x, i, all) => all.findIndex((y) => y.url === x.url) === i);
    for (const l of links) alternates.set(l.url, links);
}
for (const key of TOOL_KEYS) {
    const paths = toolAlternates(key);
    const links = LOCALES.map((l) => ({ lang: LOCALE_META[l].htmlLang, url: abs(paths[l]) }));
    for (const link of links) alternates.set(link.url, links);
}
for (const g of guides) {
    const links = guides.filter((o) => o.key === g.key).map((o) => ({ lang: LOCALE_META[o.lang].htmlLang, url: abs(o.path) }));
    alternates.set(abs(g.path), links);
}
const guideDate = new Map(guides.map((g) => [abs(g.path), g.date]));
const staticDate = new Map<string, string>();
for (const l of LOCALES) {
    staticDate.set(abs('/' + PAGE_PATHS.methodology[l]), METHODOLOGY_REVIEWED);
    staticDate.set(abs('/' + PAGE_PATHS.assistants[l]), '2026-12-21');
    staticDate.set(abs(toolPath(l, 'entry')), ENTRY_CHECKED);
    for (const k of ['privacy', 'terms', 'cookies', 'notice'] as const) staticDate.set(abs('/' + PAGE_PATHS[k][l]), LEGAL_UPDATED);
}
// Static pages have no reliable per-page revision date. Do not infer their lastmod from unrelated guides.
const sitemapLocales = LOCALES.map(locale => ({ locale, guides: PAGE_PATHS.guides[locale], insurance: PAGE_PATHS.insurance[locale] }));
const sitemapChunks = Object.fromEntries(LOCALES.flatMap(locale =>
    ['pages', 'guides', 'products'].map(type => {
        const name = `${locale}-${type}`;
        return [name, <T extends { url: string }>(item: T) =>
            sitemapGroup(item.url, sitemapLocales) === name ? item : undefined];
    })
));
const HOMES = new Set(LOCALES.map((l) => abs('/' + PAGE_PATHS.home[l])));
const COMPARE = new Set(LOCALES.map((l) => abs('/' + PAGE_PATHS.compare[l])));
const LEGAL = new Set((['privacy', 'terms', 'cookies', 'notice'] as const).flatMap((k) => LOCALES.map((l) => abs('/' + PAGE_PATHS[k][l]))));

// https://astro.build/config
export default defineConfig({
    // A verificação de origem do Astro é feita em src/middleware.ts, para poder excluir /mcp (os assistentes de IA
    // terminam a sessão com um DELETE sem Content-Type, que o Astro recusava com 403).
    security: { checkOrigin: false },
    site: SITE,
    trailingSlash: 'never',
    build: { format: 'file' },
    vite: {
        plugins: [tailwindcss()]
    },
    markdown: {
        remarkPlugins: [remarkKeyLinks],
        rehypePlugins: [rehypeContextualCta]
    },
    integrations: [
        sitemap({
            filter: (page) => !page.includes('/404') && !archivedPaths.has(new URL(page).pathname.replace(/\/$/, '') || '/'),
            chunks: sitemapChunks,
            serialize(item) {
                const url = item.url.replace(/\/$/, '') || item.url;
                const key = url === SITE ? `${SITE}/` : url;
                const date = guideDate.get(key) ?? staticDate.get(key);
                const isGuide = guideDate.has(key);
                const links = alternates.get(key);
                return {
                    ...item,
                    url: key,
                    ...(date ? { lastmod: new Date(date).toISOString() } : { lastmod: undefined }),
                    changefreq: isGuide ? 'monthly' : LEGAL.has(key) ? 'yearly' : 'weekly',
                    priority: HOMES.has(key) ? 1.0 : COMPARE.has(key) ? 0.9 : isGuide ? 0.8 : LEGAL.has(key) ? 0.2 : 0.6,
                    // Match the HTML layout: x-default only when an English version exists.
                    ...(links && links.length > 1
                        ? { links: [...links, ...links.filter(l => l.lang === 'en').map(l => ({ lang: 'x-default', url: l.url }))] }
                        : {})
                };
            }
        })
    ],
    adapter: netlify()
});
