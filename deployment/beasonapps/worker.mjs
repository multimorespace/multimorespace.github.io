import {render,renderProduct} from './hub.mjs';
const HOME={en:render('en'),zh:render('zh')};
const ADS_TXT = 'google.com, pub-9541172831129326, DIRECT, f08c47fec0942fa0\n';
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/ads.txt') {
      if (!['GET', 'HEAD'].includes(request.method)) return new Response('Method not allowed', {status:405,headers:{Allow:'GET, HEAD'}});
      return new Response(request.method === 'HEAD' ? null : ADS_TXT, {
        headers: {'Content-Type':'text/plain; charset=utf-8','Cache-Control':'public, max-age=300','X-Content-Type-Options':'nosniff'}
      });
    }
    if (['/', '/zh/', '/zh'].includes(url.pathname) && ['GET','HEAD'].includes(request.method)) {
      if (url.pathname === '/zh') {
        url.pathname = '/zh/';
        return Response.redirect(url.toString(), 308);
      }
      return new Response(request.method === 'HEAD' ? null : HOME[url.pathname === '/' ? 'en' : 'zh'], {
        headers: {'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=120','X-Content-Type-Options':'nosniff'}
      });
    }
    const product = url.pathname.match(/^\/(zh\/)?apps\/([a-z0-9-]+)\/?$/);
    if (product && ['GET','HEAD'].includes(request.method)) {
      const page=renderProduct(product[2],product[1]?'zh':'en');
      if (!page) return new Response(request.method==='HEAD'?null:'Page not found',{status:404});
      if (!url.pathname.endsWith('/')) {
        url.pathname += '/';
        return Response.redirect(url.toString(),308);
      }
      return new Response(request.method==='HEAD'?null:page,{
        headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=120','X-Content-Type-Options':'nosniff'}
      });
    }
    // Existing support, legal and app-specific paths stay on the Phantom host.
    // Browsers preserve an incoming fragment when Location has no fragment.
    if (!['GET', 'HEAD'].includes(request.method)) return new Response('Method not allowed', {status:405,headers:{Allow:'GET, HEAD'}});
    url.hostname = 'phantom.beasonapps.com';
    url.protocol = 'https:';
    return new Response(null, {status:301, headers:{Location:url.toString(), 'Cache-Control':'public, max-age=300'}});
  }
};
