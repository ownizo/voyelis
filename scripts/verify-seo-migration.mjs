import fs from 'node:fs/promises';
import path from 'node:path';
const map = JSON.parse(await fs.readFile('src/data/seo-migrations.json','utf8'));
const rules = await fs.readFile('public/_redirects','utf8');
const site='https://voyelis.com';
const slugs = new Set(map.map(m=>m.from));
const files=await fs.readdir('dist');
const sitemapFiles=files.filter(f=>/^sitemap.*\.xml$/.test(f));
if (!sitemapFiles.length) throw new Error('No built sitemap in dist');
const xml=(await Promise.all(sitemapFiles.map(f=>fs.readFile(path.join('dist',f),'utf8')))).join('\n');
for(const m of map){
    if (slugs.has(m.to)||!rules.includes(m.from+' '+m.to+' 301!'))throw new Error('Missing redirect or chain: '+m.from);
    if(!xml.includes('<loc>'+site+m.to+'</loc>') || xml.includes('<loc>'+site+m.from+'</loc>'))throw new Error('Incorrect sitemap entry: '+m.from);
    const candidates=[path.join('dist',m.to+'.html'),path.join('dist',m.to,'index.html')];
    let html;
    for(const f of candidates){try{html=await fs.readFile(f,'utf8');break;}catch(e){if(e.code!=='ENOENT')throw e;}}
    if(!html)throw new Error('Migrated page not built: '+m.to);
    const canonical=html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0];
    if(!canonical?.includes('href="'+site+m.to+'"'))throw new Error('Incorrect canonical: '+m.to);
    const lang=html.match(/<link\b[^>]*\bhreflang=["'](?:en|fr|es)["'][^>]*>/gi)??[];
    if(!lang.some(link=>link.includes('hreflang="'+m.locale+'"')&&link.includes('href="'+site+m.to+'"')))throw new Error('Missing self hreflang: '+m.to);
}
console.log('Verified '+map.length+' migrated URLs in the built pages, redirects and sitemap.');

// Validate cross-language counterparts, stable homepages, and old URL links in
// rendered content. The redirect remains available for external/legacy links.
const rendered = new Map();
async function readRendered(urlPath) {
    if(rendered.has(urlPath)) return rendered.get(urlPath);
    const candidates=urlPath==='/' ? ['dist/index.html'] :
        [path.join('dist',urlPath+'.html'),path.join('dist',urlPath,'index.html')];
    for(const f of candidates) {
        try { const html=await fs.readFile(f,'utf8'); rendered.set(urlPath,html); return html; }
        catch(e){if(e.code!=='ENOENT')throw e;}
    }
    throw Error('Expected rendered page missing: '+urlPath);
}
const attr = (tag,name) => tag.match(new RegExp('(?:^|\\s)'+name+'=["\']([^"\']*)["\']','i'))?.[1];
const normalize = url => url.replace(/\/$/,'');
function checkAlternate(html,locale,urlPath) {
    const tags=html.match(/<link\b[^>]*>/gi)??[];
    if(!tags.some(t=>attr(t,'rel')==='alternate'&&attr(t,'hreflang')===locale&&normalize(attr(t,'href')??'')===normalize(site+urlPath)))
        throw Error('Missing reciprocal hreflang '+locale+': '+urlPath);
}
const languages = map.some(x=>x.locale==='es') ? ['en','fr','es'] : ['en','fr'];
let pairs=0;
for(const [i,locale] of languages.entries()){
    for(const m of map.filter(x=>x.locale===locale)){
        for(const targetLocale of languages.slice(i+1)){
            const counterpart=map.find(x=>x.locale===targetLocale&&x.kind===m.kind&&x.translationKey===m.translationKey);
            if(!counterpart)continue;
            checkAlternate(await readRendered(m.to),targetLocale,counterpart.to);
            checkAlternate(await readRendered(counterpart.to),locale,m.to);
            pairs++;
        }
    }
}
const homes={en:'/',fr:'/fr',es:'/es'};
for(const locale of languages){
    const home=homes[locale];
    const html=await readRendered(home);
    const tag=(html.match(/<link\b[^>]*>/gi)??[]).find(t=>attr(t,'rel')==='canonical');
    if(!tag||normalize(attr(tag,'href')??'')!==normalize(site+home))throw Error('Incorrect homepage canonical '+home);
    for(const otherLocale of languages)checkAlternate(html,otherLocale,homes[otherLocale]);
    if((html.match(/<h1(?:\s|>)/gi)??[]).length!==1)throw Error('Homepage needs one H1: '+home);
    if(!xml.includes('<loc>'+site+home+'</loc>')&&!xml.includes('<loc>'+normalize(site+home)+'</loc>'))throw Error('Missing homepage sitemap entry: '+home);
}
const stale=[];
for(const urlPath of [...map.map(x=>x.to),...languages.map(l=>homes[l])]){
    const html=await readRendered(urlPath);
    for(const tag of html.match(/<a\b[^>]*>/gi)??[]){
        const href=attr(tag,'href');if(!href)continue;
        let target;
        try{const u=new URL(href,site+urlPath);if(u.origin!==site)continue;target=normalize(u.pathname);}catch{continue;}
        if(slugs.has(target))stale.push(urlPath+' -> '+target);
    }
}
if(stale.length)throw Error('Internal links still point at redirects:\n'+[...new Set(stale)].slice(0,40).join('\n'));
console.log('Verified '+pairs+' reciprocal migrated translation pairs, '+languages.length+' homepages and migrated internal links.');
