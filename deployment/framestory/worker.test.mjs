import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.mjs';
const req=(path,method='GET')=>worker.fetch(new Request('https://framestory.beasonapps.com'+path,{method}));
test('legal pages are public, mobile responsive, and name FrameStory and contact',async()=>{
 for(const path of ['/','/privacy/','/terms/']){
  const r=await req(path);assert.equal(r.status,200);assert.match(r.headers.get('content-type'),/text\/html/);const h=await r.text();assert.match(h,/FrameStory/);assert.match(h,/addaeisidore@gmail.com/);assert.match(h,/name="viewport"/);assert.doesNotMatch(h,/<script|<form/);assert.equal(await (await req(path,'HEAD')).text(),'');
 }
 assert.match(await(await req('/privacy/')).text(),/ML Kit/);
 assert.match(await(await req('/terms/')).text(),/consumer rights/);
 assert.equal((await req('/privacy')).status,308);
 assert.equal((await req('/private')).status,404);
 assert.equal((await req('/privacy/','POST')).status,405);
});
test('localized legal pages and ads.txt are valid', async()=>{
 for(const prefix of ['/zh','/zh-hant']){
  for(const path of ['/','/privacy/','/terms/']){
   const r=await req(prefix+path);assert.equal(r.status,200);const html=await r.text();assert.match(html,/lang="zh-Han[st]"/);assert.match(html,/addaeisidore@gmail.com/);assert.match(html,/FrameStory/);assert.doesNotMatch(html,/adsbygoogle/);
  }
 }
 assert.equal(await(await req('/ads.txt')).text(),'google.com, pub-9541172831129326, DIRECT, f08c47fec0942fa0\n');
});
test('legal pages match explicit app theme and keep same-origin language links',async()=>{
 const r=await req('/zh/terms/?theme=dark');
 const h=await r.text();assert.match(h,/<title>使用条款/);assert.match(h,/color-scheme:dark/);assert.match(h,/background:#17212b/);assert.match(h,/\/zh-hant\/terms\/\?theme=dark/);
});
test('the public catalog alias redirects to the existing canonical store, and legal pages have a website language switch',async()=>{
 const r=await req('/framestory/catalog.json');assert.equal(r.status,308);assert.equal(r.headers.get('location'),'https://beasonapps.com/framestory/catalog.json');
 const h=await(await req('/zh/terms/?theme=dark')).text();assert.match(h,/class="language-switch"/);assert.match(h,/href="\/terms\/\?theme=dark"/);
});
