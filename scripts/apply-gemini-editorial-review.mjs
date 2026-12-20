/** Apply reviewed metadata/body corrections only to existing draft manifest entries. */
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {splitMd,setField} from './gemini-refresh.mjs';

export function applyEditorialReview(raw,review) {
    let {front,body}=splitMd(raw);
    let changed=false,bodyChanged=false;
    for (const {field,expected,value} of review.edits) {
        if (!['title','seoTitle','description'].includes(field)) throw Error('Disallowed editorial field '+field);
        if (typeof value!=='string'||!value.trim()||value.length>({title:150,seoTitle:60,description:200}[field])) throw Error('Invalid metadata '+field);
        const current=front.match(new RegExp('^'+field+':\\s*([^\\n]+)','m'))?.[1]?.trim().replace(/^['"]|['"]$/g,'');
        if(current===value)continue;
        if(current!==expected)throw Error('Editorial checkpoint drift in '+review.from+' '+field);
        front=setField(front,field,value);changed=true;
    }
    // FAQ text is rendered and may also be used in structured data. Only exact
    // individual question/answer lines inside the FAQ block may be edited here.
    for (const {expected,value} of review.faqReplacements??[]) {
        const match=front.match(/^faqs:[^\n]*(?:\n[ \t]+[^\n]*)*/m);
        const prefix=/^(?:[ \t]+- q: |[ \t]+a: )/;
        if(!match||typeof expected!=='string'||typeof value!=='string'||/[\r\n]/.test(expected+value)||
            !prefix.test(expected)||expected.match(prefix)[0]!==value.match(prefix)?.[0])throw Error('Invalid FAQ patch in '+review.from);
        const lines=match[0].split('\n');
        if(lines.includes(value))continue;
        if(lines.filter(line=>line===expected).length!==1)throw Error('FAQ checkpoint drift in '+review.from);
        front=front.replace(match[0],()=>lines.map(line=>line===expected?value:line).join('\n'));
        changed=true;
    }
    // A standalone answer is used for concise/structured summaries in some guides.
    // Replace only its exact quoted scalar; never alter unrelated frontmatter.
    if(review.answerReplacement){
        const {expected,value}=review.answerReplacement;
        if(typeof expected!=='string'||typeof value!=='string'||!value.trim()||/[\r\n]/.test(value))throw Error('Invalid answer patch in '+review.from);
        const line=front.match(/^answer: ([^\n]+)$/m);
        if(!line)throw Error('Missing answer in '+review.from);
        let current;
        try{current=JSON.parse(line[1]);}catch{throw Error('Answer is not a quoted scalar in '+review.from);}
        if(current!==value){
            if(current!==expected)throw Error('Answer checkpoint drift in '+review.from);
            front=front.replace(line[0],()=> 'answer: '+JSON.stringify(value));changed=true;
        }
    }
    // Product recommendation text is editorial, but product identifiers, markets,
    // comparison settings and transactional configuration must not be changed.
    for(const {expected,value} of review.pickReplacements??[]){
        const block=front.match(/^picks:[^\n]*(?:\n[ \t]+[^\n]*)*/m);
        const prefix=/^( {2}(?:intro|disclaimer): | {6}note: | {10}badge: | {12}- )(.+)$/;
        const quoted=scalar=>{
            if(!scalar.startsWith('"'))return false;
            try{return typeof JSON.parse(scalar)==='string'&&JSON.parse(scalar).trim().length>0&&!/[\r\n]/.test(JSON.parse(scalar));}catch{return false;}
        };
        // Old copy can be a plain YAML scalar. Require an unambiguously
        // quoted replacement, and restrict to the exact editorial nesting.
        const oldScalar=scalar=>quoted(scalar)||(/^[^"'!&*{}\[\]#>|%@`-][^\r\n]*$/.test(scalar)&&!/:\s|\s#/.test(scalar));
        const before=typeof expected==='string'?expected.split('\n'):[];
        const after=typeof value==='string'?value.split('\n'):[];
        if(!block||!before.length||before.length!==after.length||before.some((line,i)=>{
            const a=line.match(prefix), b=after[i].match(prefix);
            return !a||!b||a[1]!==b[1]||!oldScalar(a[2])||!quoted(b[2]);
        }))throw Error('Invalid picks editorial patch in '+review.from);
        if(block[0].includes(value))continue;
        if(block[0].split(expected).length!==2)throw Error('Picks checkpoint drift in '+review.from);
        front=front.replace(block[0],()=>block[0].replace(expected,value));changed=true;
    }
    for (const {expected,value} of review.replacements??[]) {
        if (body.includes(value)) continue;
        if(body.split(expected).length!==2)throw Error('Editorial passage changed in '+review.from);
        body=body.replace(expected,value);changed=true;bodyChanged=true;
    }
    if(bodyChanged&&/^readingTime:/m.test(front))front=setField(front,'readingTime',String(Math.max(1,Math.ceil(body.split(/\s+/).length/210))),true);
    return changed?'---\n'+front+'\n---\n\n'+body+'\n':raw;
}
async function main(){
    const manifest=JSON.parse(await fs.readFile('src/data/seo-migrations.json','utf8'));
    const es=process.argv.includes('--es');
    const reviewPath=es?'docs/seo/editorial-review-es.json':'docs/seo/editorial-review-2026-12-19.json';
    let review;
    try{review=JSON.parse(await fs.readFile(reviewPath,'utf8'));}
    catch(e){if(es&&e.code==='ENOENT'){console.log('No Spanish editorial patches yet; review still required.');return;}throw e;}
    let changed=0;
    for(const item of review){
        const m=manifest.find(x=>x.from===item.from);
        if(!m)throw Error('Review target not in migration manifest: '+item.from);
        if(!(es?['es']:['en','fr']).includes(m.locale))throw Error('Unexpected editorial locale '+m.locale);
        const file=path.join('src/content',m.kind,m.locale,m.newSlug+'.md');
        const raw=await fs.readFile(file,'utf8'),next=applyEditorialReview(raw,item);
        if(next!==raw){await fs.writeFile(file,next);changed++;}
    }
    console.log('Applied partial editorial review: '+changed+' draft pages updated; '+review.length+' addressed by this checkpoint. Full editorial review still required.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)main().catch(e=>{console.error(e.message);process.exitCode=1;});

