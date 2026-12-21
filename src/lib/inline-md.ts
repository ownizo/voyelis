import { resolveHref } from './links';
import type { Locale } from '../i18n/routes';

/** Same as inlineMd, plus [text](key:…|product:…|page:…) links to pages of this site. */
export const inlineMdLinks = (s: string, locale: Locale): string =>
    inlineMd(s).replace(/\[([^\]]+)\]\(((?:key|product|page):[^)]+)\)/g, (_, label, href) => `<a href="${resolveHref(href, locale)}">${label}</a>`);

/** Minimal inline Markdown for short frontmatter texts: escapes HTML, then **bold**. */
export function inlineMd(s: string): string {
    const esc = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    return esc.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}
