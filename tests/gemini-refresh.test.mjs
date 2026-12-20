import {test} from 'node:test';
import assert from 'node:assert/strict';
import {splitMd,setField,validateResult,migratedMarkdown,rewritePaths,updateRedirects,trustedExternalReference,checkPublicReference} from '../scripts/gemini-refresh.mjs';
import {applyEditorialReview} from '../scripts/apply-gemini-editorial-review.mjs';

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

test('allows existing source metadata, official references and valid new internal links',()=>{
    const source={...original,body:original.body+' Read the policy document before departure and review the terms carefully. Contact the provider about restrictions before purchasing.',front:original.front+'\nsources:\n  - title: Supplied source\n    url: https://reference.example/document'};
    const draft={...result,body:result.body+' Read the terms and contact the provider about restrictions. See [supplied source](https://reference.example/document), [official advice](https://www.gov.uk/guidance/foreign-travel-insurance) and [medical guide](key:medical-cover).'};
    const checked=validateResult(draft,source,'old',new Set(),new Set(['key:medical-cover']));
    assert.deepEqual(checked.referenceChanges.map(x=>x.source),['existing-frontmatter','official-external','existing-internal-target']);
    assert.throws(()=>validateResult({...draft,body:draft.body+' [fake](https://www.gov.uk.fake.example/page)'},source,'old',new Set(),new Set(['key:medical-cover'])),/Unexpected new link/);
    assert.throws(()=>validateResult({...draft,body:draft.body.replace('65','70')},source,'old',new Set(),new Set(['key:medical-cover'])),/source number/);
    assert.equal(trustedExternalReference('https://www.service-public.gouv.fr/particuliers/actualites/A16640'),true);
    assert.equal(trustedExternalReference('https://www.gov.uk@fake.example/foo'),false);
    assert.equal(trustedExternalReference('https://fakegov.uk/foo'),false);
});

test('checks new official links and never follows a redirect to an unapproved host',async()=>{
    const start='https://www.service-public.gouv.fr/example';
    const end='https://www.service-public.fr/example';
    const ok=await checkPublicReference(start,async url=>url===start?new Response(null,{status:301,headers:{location:end}}):new Response(null,{status:200}));
    assert.equal(ok,end);
    await assert.rejects(checkPublicReference(start,async()=>new Response(null,{status:302,headers:{location:'https://fake.example/'}})),/Unapproved reference redirect/);
    await assert.rejects(checkPublicReference(start,async()=>new Response(null,{status:404})),/Reference unavailable/);
});

test('allows an age already in source editorial metadata, not fabricated metadata numbers, and reports all body omissions',()=>{
    const source={...original,front:original.front.replace('Old title','Travel insurance over 70'),body:original.body+' Read [the guide](key:medical-cover) and check 90 days.'};
    const draft={...result,title:'Travel cover for travellers over 70',body:result.body+' Review [the guide](key:medical-cover) and confirm 90 days.'};
    assert.doesNotThrow(()=>validateResult({...draft},source,'old',new Set()));
    assert.throws(()=>validateResult({...draft,description:'Insurance up to 1000 euros'},source,'old',new Set()),/Unexpected new number: 1000/);
    assert.throws(()=>validateResult({...draft,body:draft.body.replace('key:medical-cover','product:senior').replace('90','80')},source,'old',new Set()),/Missing existing link: key:medical-cover; Missing source number: 90; Unexpected new number: 80/);
});

test('editorial patches preserve original fields, are idempotent and fail on drift',()=>{
    const raw=migratedMarkdown(original,result,'guides','2026-12-19');
    const review={from:'/guides/old',edits:[{field:'seoTitle',expected:result.seoTitle,value:'New reviewed title'}],replacements:[{expected:'review [your policy]',value:'read [your policy]'}]};
    const changed=applyEditorialReview(raw,review);
    assert.match(changed,/seoTitle: "New reviewed title"/);
    assert.match(changed,/translationKey: senior/);
    assert.match(changed,/read \[your policy\]/);
    assert.equal(applyEditorialReview(changed,review),changed);
    assert.throws(()=>applyEditorialReview(raw,{...review,edits:[{field:'seoTitle',expected:'Not current',value:'New title'}]}),/drift/);
});

test('identifies metadata-only repair fields without masking body failures',()=>{
    const source={...original,front:original.front+'\nseoTitle: Same SEO title'};
    const candidate={...result,title:'Old title',seoTitle:'Same SEO title',description:'A longer description with wrapping'};
    assert.throws(()=>validateResult({...candidate},source,'old',new Set()),err=>{
        assert.deepEqual(err.metadataFields,['title','seoTitle','description']);
        return true;
    });
    assert.throws(()=>validateResult({...candidate,body:result.body.replace('65','70')},source,'old',new Set()),err=>{
        assert.match(err.message,/Missing source number: 65/);
        assert.equal(err.metadataFields,undefined);
        return true;
    });
    assert.throws(()=>validateResult({...result,seoTitle:'x'.repeat(61)},source,'old',new Set()),err=>{
        assert.deepEqual(err.metadataFields,['seoTitle']);
        return true;
    });
});

test('editorial FAQ corrections are restricted to exact question or answer lines',()=>{
    const raw=migratedMarkdown({...original,front:original.front+'\nfaqs:\n  - q: Is this guaranteed?\n    a: Yes'},result,'guides','2026-12-19');
    const review={from:'/guides/old',edits:[],faqReplacements:[{expected:'    a: Yes',value:'    a: Check the terms.'}]};
    const updated=applyEditorialReview(raw,review);
    assert.match(updated,/a: Check the terms\./);
    assert.equal(applyEditorialReview(updated,review),updated);
    assert.throws(()=>applyEditorialReview(raw,{...review,faqReplacements:[{expected:'translationKey: senior',value:'translationKey: different'}]}),/Invalid FAQ patch/);
    assert.throws(()=>applyEditorialReview(raw,{...review,faqReplacements:[{expected:'    a: Yes',value:'    a: No\nlang: pt'}]}),/Invalid FAQ patch/);
});

test('editorial answer correction only replaces an exact top-level quoted scalar',()=>{
    const raw=migratedMarkdown({...original,front:original.front+'\nanswer: "An overly broad guarantee."'},result,'guides','2026-12-19');
    const review={from:'/guides/old',edits:[],answerReplacement:{expected:'An overly broad guarantee.',value:'Cover depends on the policy terms.'}};
    const updated=applyEditorialReview(raw,review);
    assert.match(updated,/answer: "Cover depends on the policy terms\."/);
    assert.equal(applyEditorialReview(updated,review),updated);
    assert.throws(()=>applyEditorialReview(raw,{...review,answerReplacement:{expected:'Different',value:'No guarantee.'}}),/drift/);
    assert.throws(()=>applyEditorialReview(raw,{...review,answerReplacement:{expected:'An overly broad guarantee.',value:'No\nlang: pt'}}),/Invalid answer patch/);
});

test('picks editorial corrections cannot modify product identity or comparison configuration',()=>{
    const raw=migratedMarkdown({...original,front:original.front+'\npicks:\n  intro: "Example"\n  groups:\n    - market: all\n      items:\n        - name: "Plan"\n          points:\n            - "Guaranteed"\ncompare:\n  purpose: leisure'},result,'guides','2026-12-19');
    const review={from:'/guides/old',edits:[],pickReplacements:[{expected:'            - "Guaranteed"',value:'            - "Subject to terms"'}]};
    const updated=applyEditorialReview(raw,review);
    assert.match(updated,/Subject to terms/);assert.match(updated,/name: "Plan"/);assert.match(updated,/purpose: leisure/);
    assert.equal(applyEditorialReview(updated,review),updated);
    assert.throws(()=>applyEditorialReview(raw,{...review,pickReplacements:[{expected:'        - name: "Plan"',value:'        - name: "Other"'}]}),/Invalid picks/);
});

test('picks plain scalar copy may be quoted safely without changing config',()=>{
    const raw=migratedMarkdown({...original,front:original.front+'\npicks:\n  intro: Example\n  groups:\n    - market: all\n      items:\n        - name: Plan\n          badge: Available\n          points:\n            - Guaranteed'},result,'guides','2026-12-19');
    const review={from:'/guides/old',edits:[],pickReplacements:[{expected:'            - Guaranteed',value:'            - "Subject to terms"'}]};
    const updated=applyEditorialReview(raw,review);
    assert.match(updated,/Subject to terms/);assert.match(updated,/name: Plan/);
    assert.equal(applyEditorialReview(updated,review),updated);
    assert.throws(()=>applyEditorialReview(raw,{...review,pickReplacements:[{expected:'    - market: all',value:'    - "another"'}]}),/Invalid picks/);
    assert.throws(()=>applyEditorialReview(raw,{...review,pickReplacements:[{expected:'            - Guaranteed',value:'            - new: config'}]}),/Invalid picks/);
});
 
test('permits exact source figures from visible FAQ and product/answer/citation text, not operational metadata',()=>{
    const source={...original,body:original.body+' Read the terms carefully and check which assistance and eligibility rules apply.',front:original.front+'\norder: 42\nfaqs:\n  - q: Is help available?\n    a: 24/7 assistance is listed.\npicks:\n  note: "Maximum age 75; check terms."\nanswer: "Check cover for 90 days."\nsources:\n  - title: "Directive 2015/2302"\n    url: https://eur-lex.europa.eu/eli/dir/2015/2302/oj'};
    const draft={...result,body:result.body+' Check the listed 24/7 assistance, age 75, 90 days and Directive 2015/2302.'};
    assert.doesNotThrow(()=>validateResult({...draft},source,'old',new Set()));
    assert.throws(()=>validateResult({...draft,body:draft.body+' Claim 42.'},source,'old',new Set()),/Unexpected new number: 42/);
    assert.throws(()=>validateResult({...draft,body:draft.body+' Claim 2026.'},source,'old',new Set()),/Unexpected new number: 2026/);
});

test('Spanish draft preserves numeric context and localized link and validates new metadata',()=>{
    const source=splitMd('---\nlang: es\ntranslationKey: senior\ntitle: Seguro de viaje para mayores\nseoTitle: Seguro para mayores\ndescription: Comprueba tu seguro antes de viajar.\n---\n\n## Antes de viajar\nA los 65 años, revisa [las condiciones](product:senior) antes de contratar.');
    const draft={title:'Cómo comparar seguros de viaje después de los 65 años',seoTitle:'Seguros de viaje a partir de los 65 años',description:'Revisa las garantías de asistencia antes de elegir una póliza para viajar.',slug:'comparar-seguro-viaje-mayores',body:'## Revisa las condiciones\nSi tienes 65 años, consulta [las condiciones](product:senior) antes de seleccionar una oferta.'};
    assert.equal(validateResult(draft,source,'mayores',new Set()).slug,draft.slug);
    assert.throws(()=>validateResult({...draft,body:draft.body.replace('65','70')},source,'mayores',new Set()));
    assert.equal(rewritePaths('/es/guias/antiguo /fr/guides/antiguo https://voyelis.com/es/guias/antiguo',[{from:'/es/guias/antiguo',to:'/es/guias/nuevo'}]),'/es/guias/nuevo /fr/guides/antiguo https://voyelis.com/es/guias/nuevo');
    assert.equal(trustedExternalReference('https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Consejos-de-viaje.aspx'),true);
    assert.equal(trustedExternalReference('https://www.gob.es.example.com/'),false);
});
