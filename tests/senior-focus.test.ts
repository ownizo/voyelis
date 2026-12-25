import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { LOCALES } from '../src/i18n/routes.ts';
import { ARCHIVED_GUIDES, ARCHIVED_PRODUCTS, SENIOR_GUIDES, isArchived } from '../src/data/editorial-focus.ts';
import { CLUSTER_KEYS, clusterGuides } from '../src/data/clusters.ts';
import { UI_STRINGS } from '../src/i18n/ui.ts';

const read = (file: string) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
test('archive policy is consistent in every active language and preserves senior pillars', () => {
    for (const locale of LOCALES) {
        for (const kind of ['guides', 'products'] as const) {
            const files = readdirSync(new URL('../src/content/' + kind + '/' + locale, import.meta.url));
            const keys = files.map(f => read('src/content/' + kind + '/' + locale + '/' + f).match(/^translationKey:\s*['"]?([^'"\s]+)/m)?.[1]);
            for (const key of kind === 'guides' ? ARCHIVED_GUIDES : ARCHIVED_PRODUCTS) assert.ok(keys.includes(key), key + ': ' + locale);
            if (kind === 'guides') for (const key of SENIOR_GUIDES) assert.ok(keys.includes(key) && !isArchived('guides', key), key);
            else assert.ok(keys.includes('senior') && !isArchived('products','senior'));
        }
        // The home page presents the service; the age terms belong to the senior page and the over-80 guide.
        assert.match(UI_STRINGS[locale].meta.homeTitle, /^Voyelis \| /);
        assert.doesNotMatch(UI_STRINGS[locale].meta.homeTitle + UI_STRINGS[locale].home.accent, /65|70|80|90/);
    }
});
test('MCP registry, discovery, runtime and plugin share version and focus', () => {
    const descriptors = ['server.json','public/.well-known/mcp.json','public/.well-known/mcp/server-card.json','.claude-plugin/plugin.json'].map(f => JSON.parse(read(f)));
    assert.ok(descriptors.every(d => d.version === '1.7.0' && /senior/i.test(d.description)));
    assert.ok(descriptors[0].description.length <= 100);
    assert.deepEqual(descriptors[1].prompts, ['senior_travel_insurance_quote','travel_insurance_quote']);
    assert.match(read('src/lib/mcp/server.ts'), /version: '1.7.0'/);
    assert.match(read('src/lib/mcp/tools.ts'), /await activeGuidesFor\(locale\)/);
    assert.match(read('src/lib/llms.ts'), /await activeGuidesFor\(locale\)/);
});

test('the senior trip and health guides are linked from existing pages, link to each other and leave the head term to the senior page', () => {
    const NEW = ['cruise-over-65', 'usa-over-65', 'heart-conditions', 'long-stay-over-65', 'parents', 'diabetes', 'cancer', 'joint-replacement', 'partner-condition', 'medication-abroad', 'claims-process'];
    const HEAD = /\[(travel insurance (for )?over 65s?|assurance voyage senior|seguro de viaje para mayores)\]\(key:/i;
    for (const locale of LOCALES) {
        const dir = 'src/content/guides/' + locale;
        const guides = readdirSync(new URL('../' + dir, import.meta.url)).map((f) => read(dir + '/' + f));
        const keyOf = (md: string) => md.match(/^translationKey:\s*(\S+)/m)![1];
        for (const key of NEW) {
            const from = guides.filter((md) => !NEW.includes(keyOf(md)) && md.includes('(key:' + key + ')')).length;
            assert.ok(from >= 2, `${locale}: only ${from} older guides link to ${key}`);
            const own = guides.find((md) => keyOf(md) === key)!;
            assert.ok(NEW.some((k) => k !== key && own.includes('(key:' + k + ')')), key);
            assert.ok(own.includes('(product:senior)') || own.includes('(key:over-80)') || own.includes('(key:annual-over-65)'), key);
            assert.match(own, /^> \*\*/m, `${locale}/${key} has no summary box`);
            assert.doesNotMatch(own, /\[Insert/);
        }
        for (const md of guides) assert.doesNotMatch(md, HEAD);
        for (const key of ['cancellation-reasons', 'cfar', 'cancellation-only-vs-full']) assert.ok(guides.find((md) => keyOf(md) === key)!.includes('(key:cancellation)'), key);
    }
});

test('the methodology page states the real number of active topics', () => {
    const topics = CLUSTER_KEYS.flatMap(clusterGuides).filter((key) => !isArchived('guides', key)).length;
    const text = read('src/i18n/eeat.ts');
    for (const word of ['topics', 'sujets', 'temas']) assert.ok(text.includes(`${topics} ${word},`), `${topics} ${word}`);
});
