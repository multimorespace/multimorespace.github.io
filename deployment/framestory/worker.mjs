import {nav,home,legalBody,designCss} from "./presentation.mjs";
import localized from "./localized.mjs";
const host = 'framestory.beasonapps.com';
const email = 'addaeisidore@gmail.com';
const date = 'December 27, 2026';
const legal = {
  '/privacy/': ['Privacy Policy', `
    <p class="lede">FrameStory is a photo and collage editor from Fidei Trading Limited. This policy explains how the current app and its online artwork catalog handle information.</p>
    <h2>1. Your projects and selected media</h2><p>Your designs, notes, imported photos and videos, edits, preferences, and downloaded artwork are saved in app storage on your Android device. You choose the media to import through Android's system picker. FrameStory processes images and video on your device and does not upload your projects or selected media to our artwork service. You choose where to save or share exported designs; the destination app or provider handles those files under its own policy.</p>
    <h2>2. Online content and service requests</h2><p>The app can retrieve the artwork catalog, preview images, and packs over HTTPS from our Fidei Trading Limited website. Opening legal pages also makes an HTTPS request. Our hosting and security provider, Cloudflare, processes normal network information such as IP address, browser or app request headers, requested resources and request time to deliver content, prevent abuse, and diagnose service problems. FrameStory does not require an account or upload your library to these endpoints. We do not sell personal information or use the catalog to serve personalized ads.</p>
    <h2>3. On-device background removal</h2><p>FrameStory uses Google's ML Kit Selfie Segmentation SDK to separate people from backgrounds on your device. According to Google's ML Kit privacy documentation, input images and outputs are processed locally. The SDK may send Google technical information including app and device information, API configuration, usage and performance metrics for diagnostics, maintenance and improvement over encrypted connections. Google handles this information under its privacy policy. See developers.google.com/ml-kit/android-data-disclosure and policies.google.com/privacy for details.</p>
    <h2>4. Retention and deletion</h2><p>Saved projects remain locally until you delete them. Deleting a project removes its saved design; separately stored or shared media and exports are not necessarily removed. Removing a downloaded artwork pack removes its cached pack, without deleting artwork already inserted into a design. Clearing FrameStory's storage or uninstalling removes the app's private local records and imported copies; original media and exports saved elsewhere remain. No FrameStory account is required in the current app. Normal hosting security and diagnostic records are retained according to provider operational policies; support correspondence is kept as needed to resolve the request or meet lawful obligations.</p>
    <h2>5. Security and choices</h2><p>App-private storage is protected by Android's normal app isolation. Online catalog and legal requests use HTTPS. You can avoid online artwork downloads and keep editing with locally available materials. Please keep a separate copy of important exports. You may contact us to ask about access, correction or deletion of information you have sent to us. We may need to confirm your request and may retain information where legally required.</p>
    <h2>6. Contact and updates</h2><p>For privacy questions, contact Fidei Trading Limited at <span class="contact">${email}</span>. We will update this policy when our app or data practices change and revise the date above.</p>`],
  '/terms/': ['Terms of Use', `
    <p class="lede">These terms apply to FrameStory, a design and collage editor provided by Fidei Trading Limited.</p>
    <h2>1. Using FrameStory</h2><p>You may use FrameStory to create, edit and export your own designs. Use it only lawfully and respect the rights, privacy and safety of others. Do not distribute unlawful content, impersonate others, or use media without appropriate permission.</p>
    <h2>2. Your work and included artwork</h2><p>You retain rights to the content you import and the original work you create. You are responsible for obtaining the rights needed to use and share that content. You may use the artwork supplied in the FrameStory catalog as part of your finished personal and commercial designs. You may not redistribute or sell the supplied standalone artwork files or packs, misrepresent them as your own stock library, or remove protections in order to redistribute them. Third-party materials you independently obtain are subject to their own terms.</p>
    <h2>3. Storage and availability</h2><p>Projects are primarily saved on your device. No cloud project backup or synchronization is included in the current app. Export or back up important work before uninstalling, clearing storage or replacing your device. Online catalog availability, art and app features may change. We aim to maintain a reliable service, but cannot guarantee uninterrupted availability or that every device or media format will be supported.</p>
    <h2>4. Purchases</h2><p>The current preview does not require a FrameStory account or a paid subscription to download the available art packs. If paid features are introduced later, the purchase price, terms, renewal and cancellation information will be shown before purchase as applicable.</p>
    <h2>5. Limitations and consumer rights</h2><p>To the extent permitted by applicable law, the app and online catalog are provided as available. Nothing in these terms limits rights that cannot lawfully be excluded, including mandatory consumer protections. You remain responsible for reviewing the results of edits, background removal and exports before using them publicly.</p>
    <h2>6. Support and changes</h2><p>For questions contact Fidei Trading Limited at <span class="contact">${email}</span>. We may update these terms to reflect app changes and will revise the date above.</p>`]
};
const css = `*{box-sizing:border-box}html{color-scheme:light dark}body{margin:0;background:#f6f5f1;color:#24302b;font:16px/1.7 system-ui,-apple-system,sans-serif}main{max-width:820px;margin:auto;padding:40px 24px 72px}.brand{font-size:14px;letter-spacing:.08em;color:#436b5d;font-weight:700}h1{font:600 clamp(32px,6vw,52px)/1.12 Georgia,serif;letter-spacing:-.03em;margin:22px 0 12px}h2{font-size:19px;margin:30px 0 8px}p{margin:0 0 16px}.lede{font-size:19px;line-height:1.5}.date{color:#64736b;font-size:13px;margin-bottom:24px}.links{display:flex;gap:12px;flex-wrap:wrap;margin-top:32px}.links a{padding:12px 18px;border:1px solid #bccbc3;border-radius:12px;text-decoration:none;color:inherit;font-weight:600}.contact{overflow-wrap:anywhere}footer{border-top:1px solid #d4ddd5;margin-top:48px;padding-top:20px;color:#64736b;font-size:13px}@media(prefers-color-scheme:dark){body{background:#19221f;color:#e1e9e3}.brand,.date,footer{color:#a7c3b5}.links a{border-color:#4b6357}footer{border-color:#43554c}}`;
function page(title,body,pathname,lang="en",prefix="") {
 const isHome=pathname===prefix+"/";
 const leaf=pathname.replace(/^\/(zh-hant|zh)(?=\/)/,"");
 const languageName=lang==="en"?"English":lang==="zh-Hans"?"简体中文":"繁體中文";
 const languageSwitch=`<div class="language-row"><details class="language-switch"><summary>🌐 ${languageName}</summary><div><a href="${leaf}" lang="en">English</a><a href="/zh${leaf}" lang="zh-Hans">简体中文</a><a href="/zh-hant${leaf}" lang="zh-Hant">繁體中文</a></div></details></div>`;
 const labels=lang==="en"?["Home","Privacy Policy","Terms of Use","Effective"]:lang==="zh-Hans"?["首页","隐私政策","使用条款","生效日期"]:["首頁","隱私政策","使用條款","生效日期"];
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} · FrameStory</title><meta name="description" content="FrameStory by Fidei Trading Limited: ${title}"><link rel="canonical" href="https://${host}${pathname}"><link rel="icon" href="/images/icon.svg" type="image/svg+xml"><style>${css}${designCss}</style></head><body class="${isHome?"home":"legal"}">${nav(lang,prefix)}<main>${languageSwitch}${isHome?home(lang,prefix):`<div class="brand">FRAMESTORY · FIDEI TRADING LIMITED</div><h1>${title}</h1><p class="date">${labels[3]} ${lang==="en"?date:"2026-12-27"}</p>${legalBody(body,lang,lang==="en"?date:"2026-12-27")}`}<nav class="links"><a href="${prefix}/">${labels[0]}</a><a href="${prefix}/privacy/">${labels[1]}</a><a href="${prefix}/terms/">${labels[2]}</a></nav><footer>FrameStory · Fidei Trading Limited · ${email}</footer></main></body></html>`;
}

// App WebView explicitly selects its in-app theme; ordinary website visitors follow system.
function themed(html,theme){
 if(!['dark','light'].includes(theme))return html;
 const palette=theme==='dark'?'html{color-scheme:dark}body{background:#17212b;color:#eef3f8}.brand,.date,footer{color:#a0b2c1}.links a{border-color:#4d6274}footer{border-color:#304252}':'html{color-scheme:light}body{background:#fff;color:#18222b}.brand,.date,footer{color:#657786}.links a{border-color:#9eb0be}footer{border-color:#e2e7ec}';
 return html.replace('<body class="','<body class="in-app ').replace('</style>',palette+(theme==='dark'?'body{--card:#202e3b;--rule:#304252;--accent:#67b4ef}.legal-meta small{color:#a0b2c1}':'body{--card:#fff;--rule:#e2e7ec;--accent:#247eae}.legal-meta small{color:#657786}')+'</style>').replace(/href="(\/[^"?#]*)"/g,'href="$1?theme='+theme+'"');
}
const headers={'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache, max-age=0, must-revalidate','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
export default {async fetch(request,env={}){
  const u=new URL(request.url);
  if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
  if(u.pathname==='/images/icon.svg'||/^\/images\/(discover|editor|artwork|photo-crop|text|preview)\.webp$/.test(u.pathname)){return env.ASSETS?env.ASSETS.fetch(request):new Response(null,{status:404});}
  if(u.pathname==='/robots.txt')return new Response(request.method==='HEAD'?null:'User-agent: *\nAllow: /\nSitemap: https://'+host+'/sitemap.xml\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}});
  if(u.pathname==='/sitemap.xml'){
    const paths=['','/zh','/zh-hant'].flatMap(p=>['/','/privacy/','/terms/'].map(v=>p+v));
    return new Response(request.method==='HEAD'?null:'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>https://'+host+p+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}});
  }
  if(u.pathname==='/ads.txt')return new Response(request.method==='HEAD'?null:'google.com, pub-9541172831129326, DIRECT, f08c47fec0942fa0\n',{headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'public, max-age=300'}});
  const m=/^\/(zh-hant|zh)(\/.*)?$/.exec(u.pathname);
  if(m){
    const path=m[2]||'/';if(!m[2]||path==='/privacy'||path==='/terms')return Response.redirect('https://'+host+u.pathname+'/',308);
    const key=({'/':'home','/privacy/':'privacy','/terms/':'terms'})[path];
    if(key){
      const [title,body]=localized[m[1]][key];
      return new Response(request.method==='HEAD'?null:themed(page(title,body,u.pathname,m[1]==='zh'?'zh-Hans':'zh-Hant','/'+m[1]),u.searchParams.get("theme")),{headers});
    }
  }
  if(u.pathname==='/privacy'||u.pathname==='/terms')return Response.redirect('https://'+host+u.pathname+'/',308);
  if(u.pathname==='/'||Object.hasOwn(legal,u.pathname)){
    const [title,body]=u.pathname==='/'?['Make something worth remembering.',`<p class="lede">FrameStory is a creative canvas for photo collages, story layouts and personal designs.</p><p>Explore templates, edit layers, add typography and watercolor artwork, work with photos and short clips, then export your finished design. Your work stays on your device. Online artwork packs are available in the app.</p><p>FrameStory is currently in development preview. This website provides product information, privacy and terms; no app download or payment is offered here.</p>`]:legal[u.pathname];
    return new Response(request.method==='HEAD'?null:themed(page(title,body,u.pathname),u.searchParams.get("theme")),{headers});
  }
  // Preserve the existing origin and expose the same public data on the dedicated subdomain.
  if(/^\/framestory\/(catalog\.json|covers\/[a-z0-9-]+\.jpg|thumbs\/[a-z0-9-]+\.png|packs\/[a-z0-9-]+-\d+\.zip)$/.test(u.pathname)){
    return Response.redirect('https://beasonapps.com'+u.pathname,308);
  }
  return new Response('Not found',{status:404,headers:{'Content-Type':'text/plain','X-Robots-Tag':'noindex'}});
}};
