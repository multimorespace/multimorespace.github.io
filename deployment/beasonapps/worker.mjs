import {render,renderApps,renderProduct,renderPrivacy,renderGuides,renderUpdates,renderSupport,renderAbout,renderContact,renderTerms,renderArticle,render404,BASE} from './hub.mjs';
import {profiles} from './content/profiles.mjs';
import {approvedArticles as publishedArticles} from './content/published-articles.mjs';
const ADS_TXT='google.com, pub-9541172831129326, DIRECT, f08c47fec0942fa0\n';
const pages={'/':render,'/apps/':renderApps,'/guides/':renderGuides,'/updates/':renderUpdates,'/support/':renderSupport,'/about/':renderAbout,'/contact/':renderContact,'/privacy/':renderPrivacy,'/terms/':renderTerms};
const escXML=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const canonicalPages=[...Object.keys(pages),...Object.keys(profiles).map(s=>'/apps/'+s+'/')];
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'+canonicalPages.flatMap(p=>['','/zh'].map(pre=>'<url><loc>'+escXML(BASE+pre+p)+'</loc><xhtml:link rel="alternate" hreflang="en" href="'+BASE+p+'"/><xhtml:link rel="alternate" hreflang="zh-Hans" href="'+BASE+'/zh'+p+'"/></url>')).join('')+publishedArticles.filter(a=>a.status==='published'&&a.published&&a.reviewer).map(a=>'<url><loc>'+BASE+'/guides/'+escXML(a.slug)+'/</loc><lastmod>'+escXML(a.updated)+'</lastmod></url>').join('')+'</urlset>\n';
const robots='User-agent: *\nAllow: /\nDisallow: /_editorial/\nSitemap: '+BASE+'/sitemap.xml\n';
// Preserve exact legacy app-specific resources without redirecting arbitrary missing routes.
const legacyExact=new Set(['/app-ads.txt','/privacy','/privacy.html','/terms-of-service.html','/website-privacy/','/website-privacy','/ja','/ja/','/ko','/ko/','/styles.css','/support.css','/support.js','/index.html','/contact/index.html','/guides/index.html','/website-privacy/index.html','/ja/index.html','/ko/index.html']);
const response=(req,body,contentType,status=200,cache='public, max-age=120')=>new Response(req.method==='HEAD'?null:body,{status,headers:{'Content-Type':contentType,'X-Content-Type-Options':'nosniff','Cache-Control':cache}});
function redirect(url,target,code=308){url.pathname=target;return Response.redirect(url.toString(),code)}
export default {
 async fetch(req,env={}){
  const url=new URL(req.url),p=url.pathname;
  if(!['GET','HEAD'].includes(req.method))return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
  if(p==='/ads.txt')return response(req,ADS_TXT,'text/plain; charset=utf-8',200,'public, max-age=300');
  if(p==='/robots.txt')return response(req,robots,'text/plain; charset=utf-8',200,'public, max-age=300');
  if(p==='/sitemap.xml')return response(req,sitemap,'application/xml; charset=utf-8',200,'public, max-age=300');
  // FrameStory's public, data-only artwork catalog. Only declared asset formats
  // are served; no screenshots, project content, source files or review drafts.
  if (p.startsWith('/framestory/')) {
    const isCatalog = p === '/framestory/catalog.json';
    const isCover = /^\/framestory\/covers\/[a-z0-9-]+\.jpg$/.test(p);
    const isThumb = /^\/framestory\/thumbs\/[a-z0-9-]+\.png$/.test(p);
    const isPack = /^\/framestory\/packs\/[a-z0-9-]+-[0-9]+\.zip$/.test(p);
    if (!(isCatalog || isCover || isThumb || isPack) || !env.ASSETS)
      return response(req,'Asset not found','text/plain; charset=utf-8',404,'no-store');
    const asset=await env.ASSETS.fetch(req);
    if(asset.status!==200 && asset.status!==206 && asset.status!==304)
      return response(req,'Asset not found','text/plain; charset=utf-8',404,'no-store');
    const headers=new Headers(asset.headers);
    headers.set('Content-Type',isCatalog?'application/json; charset=utf-8':isCover?'image/jpeg':isThumb?'image/png':'application/zip');
    headers.set('Cache-Control',isCatalog?'public, max-age=60, must-revalidate':isPack?'public, max-age=31536000, immutable':'public, max-age=300, must-revalidate');
    headers.set('X-Content-Type-Options','nosniff');
    headers.set('X-Robots-Tag','noindex, nofollow');
    return new Response(req.method==='HEAD'||asset.status===304?null:asset.body,{status:asset.status,headers});
  }
  if(p.startsWith('/studio/')){
    if(env.ASSETS)return env.ASSETS.fetch(req);
    return response(req,'Asset not found','text/plain; charset=utf-8',404,'no-store');
  }
  if(legacyExact.has(p)||p.startsWith('/assets/')){
   url.hostname='phantom.beasonapps.com';url.protocol='https:';
   return new Response(null,{status:301,headers:{Location:url.toString(),'Cache-Control':'public, max-age=300'}});
  }
  if(p==='/zh')return redirect(url,'/zh/');
  const lang=p.startsWith('/zh/')?'zh':'en', prefix=lang==='zh'?'/zh':'', raw=prefix?p.slice(3):p;
  if(raw==='/site-privacy'||raw==='/site-privacy/')return redirect(url,prefix+'/privacy/');
  if(!raw.endsWith('/')){
   if(pages[raw+'/']||/^\/apps\/[a-z0-9-]+$/.test(raw)||/^\/guides\/[a-z0-9-]+$/.test(raw))return redirect(url,p+'/');
  }
  if(pages[raw])return response(req,pages[raw](lang),'text/html; charset=utf-8');
  const product=raw.match(/^\/apps\/([a-z0-9-]+)\/$/);
  if(product){const page=renderProduct(product[1],lang);if(page)return response(req,page,'text/html; charset=utf-8');}
  const article=raw.match(/^\/guides\/([a-z0-9-]+)\/$/);
  if(article&&lang==='en'){const page=renderArticle(article[1]);if(page)return response(req,page,'text/html; charset=utf-8');}
  return response(req,render404(lang),'text/html; charset=utf-8',404,'no-store');
 }
};
