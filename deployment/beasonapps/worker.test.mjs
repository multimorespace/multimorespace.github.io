import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.mjs';
import {apps} from './catalog.mjs';
import {profiles} from './content/profiles.mjs';
const request=(p,method='GET',env={})=>worker.fetch(new Request('https://beasonapps.com'+p,{method}),env);
const paths=['/','/apps/','/guides/','/updates/','/support/','/about/','/contact/','/privacy/','/terms/',...Object.keys(profiles).map(x=>'/apps/'+x+'/')];
test('24 bilingual canonical pages render complete metadata, headings and nav',async()=>{
 for(const prefix of ['','/zh'])for(const p of paths){
  const route=prefix+p,r=await request(route);
  assert.equal(r.status,200,route);
  const h=await r.text();
  assert.ok(h.includes('<html lang="'+(prefix?'zh-Hans':'en')+'"'));
  assert.ok(h.includes('rel="canonical" href="https://beasonapps.com'+route+'"'));
  assert.ok(h.includes('hreflang="en" href="https://beasonapps.com'+p+'"'));
  assert.ok(h.includes('hreflang="zh-Hans" href="https://beasonapps.com/zh'+p+'"'));
  assert.match(h,/<meta name="description" content="[^"]+"/);
  assert.match(h,/<meta property="og:title" content="[^"]+"/);
  assert.equal((h.match(/<h1[ >]/g)||[]).length,1,route);
  for(const nav of ['/','/apps/','/guides/','/updates/','/support/','/about/','/contact/','/privacy/','/terms/'])assert.ok(h.includes('href="'+prefix+nav+'"'),route+' '+nav);
  assert.doesNotMatch(h,/adsbygoogle\.js|ca-pub-|\/Users\//);
  for(const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
  assert.equal((await request(route,'HEAD')).status,200);
  assert.equal(await (await request(route,'HEAD')).text(),'');
  assert.equal((await request(route,'POST')).status,405);
 }
});
test('catalog retains every verified store, product and privacy destination in each language',async()=>{
 for(const prefix of ['','/zh']){
  const h=await(await request(prefix+'/apps/')).text();
  const ids=[...h.matchAll(/play\.google\.com\/store\/apps\/details\?id=([\w.]+)/g)].map(x=>x[1]);
  assert.deepEqual(ids.sort(),apps.map(x=>x.id).sort());assert.equal(new Set(ids).size,18);
  for(const a of apps){
   assert.ok(h.includes('href="'+(a.product?prefix+'/apps/'+a.product+'/':a.site)+'"'),a.id);
   if(a.policy)assert.ok(h.includes('href="'+a.policy+'"'),a.id);
  }
  assert.notEqual(apps.find(a=>a.id==='com.multispace.appcloner').id,apps.find(a=>a.id==='com.multiapp.morespace.app').id);
  for(const slug of Object.keys(profiles)){
   const h=await(await request(prefix+'/apps/'+slug+'/')).text();
   assert.match(h,/SoftwareApplication/);assert.match(h,/<details>/);assert.match(h,/<ol class="steps">/);
   assert.match(h,/<figure>/);assert.doesNotMatch(h,/noindex/);
   assert.ok(h.includes('href="https://play.google.com/store/apps/details?id='+apps.find(a=>a.product===slug).id+'"'));
  }
  for(const slug of ['calculator','auto-clicker','vidgrab','soft-days']){
   const r=await request(prefix+'/apps/'+slug+'/');assert.equal(r.status,200);assert.match(await r.text(),/noindex,follow/);
  }
 }
});
test('seller declaration, explicit legacy links, proper local status and privacy aliases',async()=>{
 assert.equal(await(await request('/ads.txt')).text(),'google.com, pub-9541172831129326, DIRECT, f08c47fec0942fa0\n');
 for(const p of ['/app-ads.txt','/website-privacy/','/privacy.html','/privacy','/terms-of-service.html','/ja/','/ko/','/assets/inkpdf.jpg','/contact/index.html','/guides/index.html']) {
  const r=await request(p+'?src=test');assert.equal(r.status,301);assert.equal(r.headers.get('location'),'https://phantom.beasonapps.com'+p+'?src=test');
 }
 for(const [a,b] of [['/site-privacy/','/privacy/'],['/zh/site-privacy','/zh/privacy/'],['/zh','/zh/'],['/apps','/apps/'],['/apps/inkpdf','/apps/inkpdf/']]) {
  const r=await request(a+'?src=test');assert.equal(r.status,308);assert.equal(r.headers.get('location'),'https://beasonapps.com'+b+'?src=test');
 }
 for(const p of ['/not-a-route/','/apps/not-a-product/','/guides/annotate-pdf/','/_editorial/annotate-pdf.json','/_review/','/content/profiles.mjs','/wrangler.jsonc']){
  const r=await request(p);assert.equal(r.status,404,p);assert.match(await r.text(),/noindex,follow/);
 }
});
test('sitemap only includes ready pages; robots is local, drafts are excluded',async()=>{
 const s=await(await request('/sitemap.xml')).text();
 assert.equal((s.match(/<loc>/g)||[]).length,paths.length*2);
 for(const prefix of ['','/zh'])for(const p of paths)assert.ok(s.includes('<loc>https://beasonapps.com'+prefix+p+'</loc>'));
 assert.doesNotMatch(s,/_editorial|\/guides\/annotate-pdf\/|phantom\.beasonapps\.com|\/apps\/calculator\//);
 const robots=await(await request('/robots.txt')).text();assert.match(robots,/Sitemap: https:\/\/beasonapps\.com\/sitemap\.xml/);
});
test('only studio assets are forwarded to static binding; privacy no ads',async()=>{
 const env={ASSETS:{fetch:r=>new Response(r.method==='HEAD'?null:'asset:'+new URL(r.url).pathname)}};
 assert.equal(await(await request('/studio/site.css','GET',env)).text(),'asset:/studio/site.css');
 assert.equal((await request('/_editorial/images/ink-annotate.webp','GET',env)).status,404);
 const privacy=await(await request('/privacy/')).text();assert.match(privacy,/Cloudflare/);assert.match(privacy,/AdSense/);assert.doesNotMatch(privacy,/adsbygoogle\.js/);
});

test('FrameStory static catalog routes preserve HTTPS asset types and exclude arbitrary files',async()=>{
 const env={ASSETS:{fetch:r=>new Response(r.method==='HEAD'?null:'asset:'+new URL(r.url).pathname)}};
 for(const [path,mime] of [
  ['/framestory/catalog.json','application/json; charset=utf-8'],
  ['/framestory/covers/travel-postcards.jpg','image/jpeg'],
  ['/framestory/thumbs/travel-postcards-01.png','image/png'],
  ['/framestory/packs/travel-postcards-1.zip','application/zip']
 ]){
  let r=await request(path,'GET',env);assert.equal(r.status,200);assert.equal(r.headers.get('content-type'),mime);assert.equal(r.headers.get('x-robots-tag'),'noindex, nofollow');assert.equal(await r.text(),'asset:'+path);
  r=await request(path,'HEAD',env);assert.equal(r.status,200);assert.equal(await r.text(),'');
  assert.equal((await request(path,'POST',env)).status,405);
 }
 assert.match((await request('/framestory/catalog.json','GET',env)).headers.get('cache-control'),/max-age=60/);
 assert.match((await request('/framestory/packs/travel-postcards-1.zip','GET',env)).headers.get('cache-control'),/immutable/);
 for(const path of ['/framestory/','/framestory/reference.zip','/framestory/private.json','/framestory/covers/leaked.png','/framestory/packs/unversioned.zip','/framestory/packs/../../wrangler.jsonc'])
  assert.equal((await request(path,'GET',env)).status,404);
 assert.equal((await request('/framestory/catalog.json')).status,404);
});

test('FrameStory complete published catalog is content-addressed and contains no reference files',async()=>{
 const {readFile,readdir}=await import('node:fs/promises');
 const {createHash}=await import('node:crypto');
 const root=new URL('./public/framestory/',import.meta.url);
 const catalog=JSON.parse(await readFile(new URL('catalog.json',root),'utf8'));
 const expected=new Set(['catalog.json']);
 const hash=b=>createHash('sha256').update(b).digest('hex');
 assert.equal(catalog.schema,1);
 assert.equal(catalog.packs.length,16);
 assert.equal(catalog.packs.reduce((n,p)=>n+p.items.length,0),131);
 assert.equal(new Set(catalog.packs.map(p=>p.id)).size,catalog.packs.length);
 for(const p of catalog.packs){
  const cover=await readFile(new URL(p.cover,root));assert.equal(hash(cover),p.coverSha256);expected.add(p.cover);
  const archive=await readFile(new URL(p.archive,root));assert.equal(hash(archive),p.sha256);assert.equal(archive.length,p.bytes);expected.add(p.archive);
  for(const a of p.items){const b=await readFile(new URL(a.thumb,root));assert.equal(hash(b),a.thumbSha256);expected.add(a.thumb)}
 }
 for(const folder of ['covers','packs','thumbs'])for(const file of await readdir(new URL(folder+'/',root)))assert.ok(expected.has(folder+'/'+file),folder+'/'+file);
 assert.ok(catalog.packs.some(p=>p.id==='travel-postcards'));
 assert.doesNotMatch(await(await request('/sitemap.xml')).text(),/framestory/);
});
