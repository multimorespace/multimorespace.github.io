beasonapps.com is served by the beasonapps-publisher Cloudflare Worker.
The bilingual public app catalog is served directly at / (English) and /zh/ (Simplified Chinese). Maintain public cards in catalog.mjs. Use exact Play package IDs, and for products with a public site but no confirmed Play listing use the preview section without a download button. Do not add private inventory fields.
GET /ads.txt retains the original AdSense seller declaration, byte-for-byte.
Other public GET/HEAD routes continue to redirect to phantom.beasonapps.com with path and query, including support and legal pages. The old Phantom origin is still GitHub Pages, main branch and root directory.
Test from this directory: node --test worker.test.mjs
Deploy: wrangler deploy --config deployment/beasonapps/wrangler.jsonc
The new catalog does not add a new advertising script or activate advertising. Existing advertising on the Phantom host is unaffected, and AdSense site approval/account settings are separate.
Dedicated product pages for former legal-only/placeholder entries live at /apps/<slug>/ and /zh/apps/<slug>/. Maintain their feature copy in products.mjs. Existing third-party and subdomain legal URLs are not changed.
