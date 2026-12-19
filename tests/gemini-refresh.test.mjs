import {test} from 'node:test';
import assert from 'node:assert/strict';
import {splitMd,setField,validateResult,migratedMarkdown,rewritePaths,updateRedirects} from '../scripts/gemini-refresh.mjs';

const original=splitMd('---\nlang: en\ntranslationKey: senior\ntitle: Old title\ndescription: >\n  A longer description\n  with wrapping\npubDate: 2026-12-01\ncompare:\n  purpose: leisure\n---\n\n## Check your cover\nAt 65, check [your policy](product:senior).\n');
const result={title:'Travel cover after retirement',seoTitle:'Travel cover after retirement',description:'What to check in your travel policy.',slug:'retirement-travel-cover',body:'## Before booking\nAt 65, review [your policy](product:senior) before making a booking.'};
const migration={from:'/guides/old',to:'/guides/new'};
test('safe frontmatter updates retain original translation, publish date and comparator settings',()=>{
    const draft=migratedMarkdown(original,result,'guides','2026-12-19');
    assert.match(draft,/translationKey: senior/); assert.match(draft,/pubDate: 2026-12-01/);
    assert.match(draft,/compare:\n  purpose: leisure/); assert.match(draft,/updatedDate: 2026-12-19/);
    assert.match(draft,/seoTitle: "Travel cover after retirement"/);
    assert.doesNotMatch(draft,/with wrapping/);
    assert.equal(splitMd(draft).body,result.body);
});
test('rejects new figures and changed links, unsafe paths and collision',()=>{
    assert.equal(validateResult({...result},original,'old',new Set()).slug,result.slug);
    for(const bad of [
        {...result,body:result.body.replace('65','70')},
        {...result,body:result.body.replace('product:senior','https://example.com')},
        {...result,slug:'../unsafe'}, {...result,slug:'old'}, {...result,body:result.body+' <script>bad</script>'}
    ])assert.throws(()=>validateResult(bad,original,'old',new Set()));
    assert.throws(()=>validateResult({...result},original,'old',new Set([result.slug])));
});
test('relinks exact root-relative or absolute paths without touching other languages or partial slugs',()=>{
    assert.equal(rewritePaths('/guides/old /fr/guides/old /guides/old-long https://voyelis.com/guides/old?x=1 https://example.com/guides/old',[migration]),
        '/guides/new /fr/guides/old /guides/old-long https://voyelis.com/guides/new?x=1 https://example.com/guides/old');
});
test('renders repeatable permanent redirects and rejects collision/chains',()=>{
    const old='/sitemap.xml /sitemap-index.xml 301\n';
    const out=updateRedirects(old,[migration]);
    assert.match(out,/\/guides\/old \/guides\/new 301!/);
    assert.match(out,/\/sitemap.xml \/sitemap-index.xml 301/);
    assert.equal(updateRedirects(out,[migration]),out);
    assert.throws(()=>updateRedirects(old,[migration,{from:'/guides/new',to:'/guides/next'}]));
});

test('rejects flattened Markdown from Gemini and preserves tables',()=>{
    const source={...original,body:'## Before booking\n\nSome practical information.\n\n## Compare\n\n| Cover | Check |\n| --- | --- |\n| Medical | Read the terms |\n\nMore details.'};
    const draft={...result,body:'## Before booking Some practical information. ## Compare | Cover | Check | | --- | --- | | Medical | Read the terms | More details.'};
    assert.throws(()=>validateResult(draft,source,'old',new Set()),/Markdown/);
});
