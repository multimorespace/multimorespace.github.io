import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.mjs';
import {apps} from './catalog.mjs';
const request=(path,method='GET')=>worker.fetch(new Request('https://beasonapps.com'+path,{method}));
test('both catalog languages have every scoped app and exact Play destinations',async()=>{
 for(const [path,lang] of [['/','en'],['/zh/','zh-Hans']]){
  const res=await request(path);
  assert.equal(res.status,200);
  const html=await res.text();
  assert.match(html,new RegExp('<html lang="'+lang+'"'));
  const packageIds=[...html.matchAll(/play\.google\.com\/store\/apps\/details\?id=([\w.]+)/g)].map(m=>m[1]);
  assert.deepEqual(packageIds.sort(),apps.flatMap(a=>a.id?[a.id]:[]).sort());
  assert.equal(new Set(packageIds).size,packageIds.length);
  assert.equal((html.match(/<article class="card">/g)||[]).length,apps.length);
  assert.match(html,/phantom\.beasonapps\.com\/contact\//);
  assert.doesNotMatch(html,/adsbygoogle\.js|\/Users\/|\.agekey|github\.com/);
 }
});
test('existing seller, support, legal, and app-host paths are unchanged',async()=>{
 const seller=await request('/ads.txt');
 assert.equal(await seller.text(),'google.com, pub-9541172831129326, DIRECT, f08c47fec0942fa0\n');
 for(const p of ['/app-ads.txt','/contact/?src=test','/guides/','/website-privacy/','/privacy.html','/terms-of-service.html','/ja/','/ko/','/nonexistent']){
  const r=await request(p);
  assert.equal(r.status,301);
  assert.equal(r.headers.get('location'),'https://phantom.beasonapps.com'+p);
 }
});
test('HEAD has no body and unsafe methods are refused',async()=>{
 for(const p of ['/','/zh/','/ads.txt']){
  const r=await request(p,'HEAD'); assert.equal(r.status,200); assert.equal(await r.text(),'');
  assert.equal((await request(p,'POST')).status,405);
 }
 assert.equal((await request('/zh')).status,308);
});
