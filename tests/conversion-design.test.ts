import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { LOCALES, pagePath } from '../src/i18n/routes.ts';
import { EXPERIENCES } from '../src/i18n/experiences.ts';

const read = (file: string) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const css = read('src/styles/globals.css');
const color = (name: string) => {
    const hex = css.match(new RegExp('--color-' + name + ': (#\\w{6});'))?.[1];
    assert.ok(hex, name);
    return hex;
};
const luminance = (hex: string) => {
    const [r,g,b] = hex.slice(1).match(/../g)!.map(x => parseInt(x,16)/255).map(x => x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4);
    return .2126*r + .7152*g + .0722*b;
};
test('main CTA colours meet WCAG AA contrast', () => {
    for (const [a,b] of [
        [color('ink'), color('coral')], [color('ink'),color('coral-deep')],
        ['#ffffff',color('experience')], ['#ffffff',color('experience-hover')],
        ['#ffffff',color('lagoon')], [color('ink-soft'),color('paper')],
        [color('lagoon-deep'),'#ffffff']
    ]) {
        const x = luminance(a), y = luminance(b);
        assert.ok((Math.max(x,y)+.05)/(Math.min(x,y)+.05) >= 4.5, a+' / '+b);
    }
});
test('all languages retain the insurance and experience paths and localized CTAs', () => {
    assert.equal(LOCALES.length,3);
    for(const lang of LOCALES){
        assert.ok(pagePath('compare',lang).startsWith('/'));
        assert.ok(pagePath('experiences',lang).startsWith('/'));
        assert.ok(EXPERIENCES[lang].home.cta && EXPERIENCES[lang].booking.title && EXPERIENCES[lang].search.button);
    }
    const home = read('src/views/Home.astro');
    assert.match(home,/href="#compare" data-cta="hero"/);
    assert.match(home,/id="compare"/);
    assert.ok(home.indexOf('id="experiences"') > home.indexOf('id="popular-title"'));
    assert.match(home,/id="experiences"/);
    assert.match(home,/action=\{xpBase\}/);
    assert.match(home,/name="q"/);
    assert.match(read('src/views/Experiences.astro'),/id="experience-booking"/);
    assert.match(read('src/components/Header.astro'),/data-vy-experience-header/);
    assert.match(read('src/components/QuoteForm.astro'),/data-offer/);
    assert.match(read('src/components/QuoteForm.astro'),/vy:quote-event/);
});
test('all homepage photographs are existing local assets', () => {
    for (const name of ['summer-mediterranean-cove','usa-new-york','spain-alhambra','france-mont-saint-michel','italy-colosseum','thailand-phi-phi','japan-chureito-fuji']) {
        assert.ok(existsSync(new URL('../public/images/'+name+'.webp',import.meta.url)),name);
    }
});

