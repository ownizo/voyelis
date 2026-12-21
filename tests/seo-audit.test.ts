import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LOCALES, pagePath } from '../src/i18n/routes.ts';
import { RESEARCH, QUOTE_RECORDS, SENIOR_LINK, EDITOR_LABEL } from '../src/i18n/research.ts';
const read = (file: string) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');

test('PWA help is created only on demand, with one localized data payload and accessible dialog', () => {
    const component = read('src/components/InstallApp.astro');
    const template = component.split('<script>')[0];
    assert.doesNotMatch(template, /<dialog|<ol/);
    assert.match(template, /variant === 'footer' \? JSON.stringify/);
    assert.match(component, /function showIosInstall\(\)/);
    assert.match(component, /createElement\('dialog'\)/);
    assert.match(component, /dialog\.setAttribute\('aria-labelledby'/);
    assert.match(component, /dialog\.addEventListener\('close', \(\) => dialog\.remove\(\)/);
    assert.match(component, /beforeinstallprompt/);
    assert.match(component, /serviceWorker\.register\('\/sw\.js'\)/);
});

test('three active locales share navigation to canonical senior product and methodology', () => {
    assert.deepEqual(LOCALES, ['en', 'fr', 'es']);
    for (const locale of LOCALES) {
        assert.ok(SENIOR_LINK[locale]);
        assert.ok(EDITOR_LABEL[locale]);
        assert.equal(RESEARCH[locale].links.length, Object.keys(QUOTE_RECORDS).length);
        assert.ok(pagePath('methodology', locale).startsWith('/'));
    }
    for (const file of ['Header', 'Footer']) {
        assert.match(read('src/components/' + file + '.astro'), /resolveHref\('product:senior', locale\)/);
    }
    assert.match(read('public/_redirects'), /\/travel-insurance\/seniors \/travel-insurance\/senior-travel-insurance-guide 301!/);
    assert.match(read('netlify/edge-functions/10-gone.js'), /de\|nl\|pl\|sv\|da/);
});

test('published quote evidence and human editorial roles are linked from commercial pages', () => {
    for (const file of ['en/senior-travel-insurance-guide.md', 'fr/assurance-voyage-senior-conseils.md', 'es/seguro-viaje-mayores-guia-coberturas.md']) {
        const content = read('src/content/products/' + file);
        assert.ok(content.includes(QUOTE_RECORDS.seniorEurope), file);
        assert.match(content, file.startsWith('es') ? /21,47/ : /33[.,]45/);
        assert.doesNotMatch(content, /^\| 8[05]/m, 'prices and limits from 80 belong to the over-80 guide');
        assert.match(content, /page:methodology#quote-research/);
    }
    assert.match(read('src/views/Product.astro'), /editor: personLd\(authorPath, e.author.role\)/);
    assert.match(read('src/views/Product.astro'), /href=\{authorPath\} rel="author"/);
    assert.match(read('src/views/Methodology.astro'), /id="quote-research"/);
    assert.match(read('src/views/About.astro'), /#quote-research/);
    assert.doesNotMatch(read('src/views/Home.astro') + read('src/i18n/ui.ts'), /£39\.22|£52\.94/, 'prices by age live on the senior page only');
});
