// Localised internal links written by key in Markdown:
//   [text](key:japan)        → the guide with translationKey "japan" in the same language
//   [text](product:family)   → the commercial page with translationKey "family"
//   [text](page:compare)     → a page from PAGE_PATHS (compare, guides, insurance, simulator, about…)
//   [text](page:compare?destinations=JP) → query strings and #anchors are kept
// Used by the Markdown pipeline (astro.config.ts) and by /llms-full.txt. An unknown key fails the build.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { LOCALES, PAGE_PATHS, guidePath, pagePath, productPath, type Locale, type PageKey } from '../i18n/routes';

type Kind = 'guides' | 'products';
type Index = Record<Kind, Map<string, Partial<Record<Locale, string>>>>;

let cached: Index | null = null;

/** translationKey → slug per language, read from the Markdown files. */
export function contentIndex(root = process.cwd()): Index {
    if (cached) return cached;
    const index: Index = { guides: new Map(), products: new Map() };
    for (const kind of ['guides', 'products'] as Kind[]) {
        for (const lang of LOCALES) {
            const dir = join(root, 'src/content', kind, lang);
            if (!existsSync(dir)) continue;
            for (const f of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
                const key = readFileSync(join(dir, f), 'utf8').match(/^translationKey:\s*['"]?([^'"\s]+)/m)?.[1];
                if (!key) continue;
                const entry = index[kind].get(key) ?? {};
                entry[lang] = f.replace(/\.md$/, '');
                index[kind].set(key, entry);
            }
        }
    }
    cached = index;
    return index;
}

export class LinkError extends Error {}

/** Resolves a key link to a localised path; returns other URLs unchanged. */
export function resolveHref(href: string, lang: Locale): string {
    const m = href.match(/^(key|product|page):([a-z0-9-]+)(.*)$/i);
    if (!m) return href;
    const [, kind, key, rest] = m;
    if (kind === 'page') {
        if (!(key in PAGE_PATHS)) throw new LinkError(`Unknown page "${key}" in link "${href}"`);
        return pagePath(key as PageKey, lang) + rest;
    }
    const idx = contentIndex();
    const map = kind === 'key' ? idx.guides : idx.products;
    const slug = map.get(key)?.[lang];
    if (!slug) throw new LinkError(`No ${kind === 'key' ? 'guide' : 'product page'} "${key}" in "${lang}" (link "${href}")`);
    return (kind === 'key' ? guidePath(lang, slug) : productPath(lang, slug)) + rest;
}

/** Language of a content file from its path (src/content/<kind>/<lang>/…). */
export function langFromPath(path: string | undefined): Locale | undefined {
    const m = path?.match(/content[\\/](?:guides|products|legal)[\\/](en|de|fr|es|nl|pl|sv|da)[\\/]/);
    return m?.[1] as Locale | undefined;
}
