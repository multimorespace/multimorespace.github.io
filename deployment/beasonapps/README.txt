Beason Apps studio website – Cloudflare Worker, bilingual English / Simplified Chinese.

Production Worker: beasonapps-publisher. Custom domain: https://beasonapps.com/.
No framework build; node --test worker.test.mjs; Node 22+ for current Wrangler.
Local preview and private editorial review: use preview.mjs in the original remediation task workspace, not this public Worker checkout.
Public Worker never serves _editorial, review routes, source files or private evidence.
Published site assets live in public/studio; the FrameStory data-only catalog is in public/framestory. Both use the ASSETS binding.

In the original remediation task workspace, to approve one article, review the draft and its evidence, verify screenshot labels,
sources, device/build caveats, and applicable product facts. Then explicitly stage:
node scripts/stage-approved-article.mjs SLUG "Reviewer" YYYY-MM-DD --confirm-owner-reviewed
Run the tests, preview the article and sitemap. No article is published merely by editing a draft.
The 12 initial articles remain drafts and are not in the public deployment.

Staging check: wrangler deploy --dry-run --config wrangler.jsonc --outdir /tmp/beason-worker-preview
Deploy the apex ONLY following owner approval: wrangler deploy --config wrangler.jsonc
Capture the previous Worker deployment/version ID first. Verify public pages, assets,
canonical URLs, sitemap, robots, and exact ads.txt afterward. If verification fails,
use Cloudflare versions/deployments rollback to the recorded previous deployment.
Never change ad-account settings or submit an AdSense review automatically.

The original seller declaration is unchanged. No automatic AdSense loader appears on the
new apex pages, including the directory, guides, support, contact, privacy or terms.
AdSense approval and future placement/consent remain separate owner checks.
Legacy app privacy, terms, assets and app-ads.txt retain explicit redirects to the
separate Phantom host. The separate Phantom GitHub Pages deployment is not published
by the Worker command; its audit fixes are prepared in the staging snapshot only.

FrameStory catalog: https://beasonapps.com/framestory/catalog.json
Only catalog.json, covers/*.jpg, thumbs/*.png and versioned packs/*.zip are served.
This path is intentionally excluded from the sitemap and carries X-Robots-Tag: noindex.
Assets are original and verified by the Android client. Do not place reference screenshots, user project media, or source files under public/framestory.
2026-12-27: published 12 packs (107 items); cloud-only Travel postcards pack confirms live refresh.
2026-12-27: added four original online-only editorial packs, 24 independent transparent PNG stickers/frame overlays; total 16 packs/131 items. Worker version d195bc04-0d22-4c46-943b-fe1eecd14c90. Previous version 29eecd1c-74a2-43cf-9cb8-8156bbe112e4.
