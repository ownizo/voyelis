import test from 'node:test';
import assert from 'node:assert/strict';
import { LOCALES, PAGE_PATHS } from '../src/i18n/routes.ts';
import { sitemapGroup } from '../src/lib/sitemap-group.ts';

const locales = LOCALES.map(locale => ({locale, guides: PAGE_PATHS.guides[locale], insurance: PAGE_PATHS.insurance[locale]}));
test('language and type partitions use the real translated routes', () => {
    for (const locale of LOCALES) {
        for (const [path, type] of [
            [PAGE_PATHS.home[locale], 'pages'],
            [PAGE_PATHS.guides[locale], 'pages'],
            [PAGE_PATHS.insurance[locale], 'pages'],
            [PAGE_PATHS.guides[locale] + '/example', 'guides'],
            [PAGE_PATHS.insurance[locale] + '/example', 'products']
        ]) {
            assert.equal(sitemapGroup('https://voyelis.com/' + path, locales), locale + '-' + type);
        }
    }
});
test('English fallback and trailing slash retain a single canonical grouping', () => {
    assert.equal(sitemapGroup('https://voyelis.com/privacy', locales), 'en-pages');
    assert.equal(sitemapGroup('https://voyelis.com/de/ratgeber/example/', locales), 'de-guides');
    assert.equal(sitemapGroup('https://voyelis.com/guides', locales), 'en-pages');
});
