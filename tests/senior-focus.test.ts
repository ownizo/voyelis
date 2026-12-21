import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { LOCALES } from '../src/i18n/routes.ts';
import { ARCHIVED_GUIDES, ARCHIVED_PRODUCTS, SENIOR_GUIDES, isArchived } from '../src/data/editorial-focus.ts';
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
        assert.match(UI_STRINGS[locale].meta.homeTitle, /65/);
        assert.match(UI_STRINGS[locale].home.accent, /90/);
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
