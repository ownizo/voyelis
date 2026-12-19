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
    const lang=html.match(/<link\b[^>]*\bhreflang=["'](?:en|fr)["'][^>]*>/gi)??[];
    if(!lang.some(link=>link.includes('hreflang="'+m.locale+'"')&&link.includes('href="'+site+m.to+'"')))throw new Error('Missing self hreflang: '+m.to);
}
console.log('Verified '+map.length+' migrated URLs in the built pages, redirects and sitemap.');
