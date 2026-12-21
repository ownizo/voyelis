import { editorOpinion, EDITOR_VIEW_TITLE, EDITOR_OPINION_NOTE } from '../i18n/editor-views';
import { eeat, AUTHOR_NAME } from '../i18n/eeat';
import { pagePath, type Locale } from '../i18n/routes';
import { SITE } from '../site';

/** The same opinion and attribution appear in HTML, llms-full.txt and the guide-reading MCP tool. */
export function editorOpinionMarkdown(kind: 'guide' | 'product', key: string, locale: Locale): string {
    const opinion = editorOpinion(kind, key, locale);
    if (!opinion) return '';
    return [
        '## ' + EDITOR_VIEW_TITLE[locale],
        '> ' + opinion,
        '— [' + AUTHOR_NAME + '](' + SITE.url + pagePath('author', locale) + '), ' + eeat(locale).author.role,
        EDITOR_OPINION_NOTE[locale]
    ].join('\n\n');
}
