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
    const review=JSON.parse(await fs.readFile('docs/seo/editorial-review-2026-12-19.json','utf8'));
    let changed=0;
    for(const item of review){
        const m=manifest.find(x=>x.from===item.from);
        if(!m)throw Error('Review target not in migration manifest: '+item.from);
        if(!['en','fr'].includes(m.locale))throw Error('Unexpected editorial locale '+m.locale);
        const file=path.join('src/content',m.kind,m.locale,m.newSlug+'.md');
        const raw=await fs.readFile(file,'utf8'),next=applyEditorialReview(raw,item);
        if(next!==raw){await fs.writeFile(file,next);changed++;}
    }
    console.log('Applied partial editorial review: '+changed+' draft pages updated; '+review.length+' addressed by this checkpoint. Full editorial review still required.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)main().catch(e=>{console.error(e.message);process.exitCode=1;});
