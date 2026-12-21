import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { CLUSTERS, CLUSTER_KEYS, clusterGuides, clusterOf } from '../src/data/clusters.ts';
import { LOCALES, PAGE_PATHS } from '../src/i18n/routes.ts';
import { ENTRY_RULES, ENTRY_UI, TOOLS, TOOLS_UI, TOOL_KEYS, toolPath } from '../src/i18n/tools.ts';
import { EDITOR_VIEWS, PRODUCT_EDITOR_VIEWS } from '../src/i18n/editor-views.ts';
import { GONE } from '../netlify/lib/gone-paths.js';

const keys = CLUSTER_KEYS.flatMap(clusterGuides);
const field = (md: string, name: string) => md.match(new RegExp(`^${name}:\\s*['"]?([^'"\\n]+)`, 'm'))?.[1].trim();
const live = new Set<string>();

test('every guide belongs to one cluster and exists in every language, with sources', () => {
    assert.equal(new Set(keys).size, keys.length);
    for (const lang of LOCALES) {
        const dir = new URL(`../src/content/guides/${lang}/`, import.meta.url);
        const found = readdirSync(dir).map((f) => {
            const md = readFileSync(new URL(f, dir), 'utf8');
            const key = field(md, 'translationKey')!;
            assert.equal(field(md, 'category'), clusterOf(key), `${lang}/${f}`);
            assert.match(md, /^sources:\n  - title:/m, `${lang}/${f} has no sources`);
            live.add(`/${PAGE_PATHS.guides[lang]}/${f.replace(/\.md$/, '')}`);
            return key;
        });
        assert.deepEqual(found.sort(), [...keys].sort());
    }
});

test('every tool is reachable from a cluster and has complete texts', () => {
    const linked = new Set(CLUSTER_KEYS.flatMap((k) => CLUSTERS[k].tools));
    for (const key of TOOL_KEYS) {
        assert.ok(linked.has(key), key);
        for (const g of TOOLS[key].guides) assert.ok(keys.includes(g), g);
        for (const s of TOOLS[key].seoTitle) assert.ok(s.length <= 60, `${s.length} ${s}`);
        for (const s of TOOLS[key].description) assert.ok(s.length <= 160, `${s.length} ${s}`);
        for (const l of LOCALES) live.add(toolPath(l, key));
    }
    const walk = (x: unknown): void => {
        if (Array.isArray(x)) {
            if (x.length === 3 && x.every((s) => typeof s === 'string')) {
                assert.ok(x.every((s) => s.length > 0));
                const vars = x.map((s) => (s.match(/\{\w+\}/g) ?? []).sort().join());
                assert.equal(new Set(vars).size, 1, x[0]);
            } else x.forEach(walk);
        } else if (x && typeof x === 'object') Object.values(x).forEach(walk);
    };
    walk([TOOLS, TOOLS_UI, ENTRY_RULES, ENTRY_UI]);
});

test('redirects end on live pages, without chains, and removed pages are not redirected', () => {
    const rules = readFileSync(new URL('../public/_redirects', import.meta.url), 'utf8').split('\n').map((l) => l.match(/^(\/\S+)\s+(\/\S+)\s+301!/)).filter((m) => !!m);
    const from = new Set(rules.map((m) => m![1]));
    assert.equal(from.size, rules.length);
    for (const [, a, b] of rules as RegExpMatchArray[]) {
        assert.ok(!from.has(b), `chain ${a} -> ${b}`);
        assert.ok(!GONE.has(a) && !GONE.has(b) && !live.has(a), a);
        if (/^\/(guides|fr\/guides|es\/guias)\//.test(b)) assert.ok(live.has(b), b);
    }
    for (const p of GONE) assert.ok(!live.has(p), p);
});

test('AI assistants can still open renamed or merged guides by their old slug', () => {
    const aliases = JSON.parse(readFileSync(new URL('../src/data/seo-migrations.json', import.meta.url), 'utf8'));
    for (const a of aliases) assert.ok(existsSync(new URL(`../src/content/${a.kind}/${a.locale}/${a.newSlug}.md`, import.meta.url)), JSON.stringify(a));
});

test('the main guide of every topic carries the editor’s view in every language', () => {
    assert.deepEqual(Object.keys(EDITOR_VIEWS).sort(), CLUSTER_KEYS.map((k) => CLUSTERS[k].pillar).sort());
    for (const v of Object.values(EDITOR_VIEWS)) for (const l of LOCALES) assert.ok(v[l]);
});


test('cluster index and product pages present the approved opinions without replacing pillar voices', () => {
    assert.deepEqual(Object.keys(PRODUCT_EDITOR_VIEWS).sort(), ['adventure','senior']);
    for (const opinion of Object.values(PRODUCT_EDITOR_VIEWS)) for(const locale of LOCALES) assert.ok(opinion[locale]);
    const read = (file:string) => readFileSync(new URL('../'+file,import.meta.url),'utf8');
    assert.match(read('src/views/Guides.astro'), /<EditorView locale=\{locale\} guide=\{c.pillar\} compact/);
    assert.match(read('src/views/Product.astro'), /kind="product"/);
    assert.match(read('src/components/EditorView.astro'), /eeat\(locale\).author.role/);
    assert.match(read('src/components/EditorView.astro'), /AUTHOR_AVATAR/);
    assert.match(read('src/lib/mcp/tools.ts'), /editorOpinionMarkdown\(g \? 'guide' : 'product'/);
    assert.match(read('src/lib/llms.ts'), /editorOpinionMarkdown\('guide', g.data.translationKey/);
    assert.match(read('src/views/Author.astro'), /AUTHOR_REGISTRY_URL/);
    assert.doesNotMatch(read('src/lib/seo.ts'), /hasCredential:/);
});
