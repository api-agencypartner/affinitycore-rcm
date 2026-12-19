// Renders every article's share image (1200 × 630) from the design-system thumbnails page into public/blog/og/<slug>.webp.
// Run after `npm run build` with the static export served, e.g. `npx serve out -l 4330` (base path /affinitycore-rcm):
//   node scripts/blog-og.js http://localhost:4330/affinitycore-rcm
// Needs playwright + sharp (dev only; both are used by the QA tools).
const { chromium } = require('playwright');
const sharp = require('sharp');
const path = require('path');

(async () => {
  const base = process.argv[2] || 'http://localhost:4330/affinitycore-rcm';
  const out = path.join(__dirname, '..', 'public', 'blog', 'og');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 1 });
  await page.goto(`${base}/design-system/blog-thumbnails/`, { waitUntil: 'networkidle' });
  // one share image per row, exactly 1200 px wide, square corners
  await page.addStyleTag({ content: '.dst-og{grid-template-columns:1200px!important}.dst-og li>div{border-radius:0!important}' });
  const slugs = await page.$$eval('[data-og]', (els) => els.map((e) => e.getAttribute('data-og')));
  for (const slug of slugs) {
    const el = page.locator(`[data-og="${slug}"] > div`);
    await el.scrollIntoViewIfNeeded();
    await page.waitForFunction((s) => [...document.querySelectorAll(`[data-og="${s}"] img`)].every((i) => i.complete && i.naturalWidth), slug);
    await page.waitForTimeout(80);
    const png = await el.screenshot({ type: 'png' });
    await sharp(png).resize(1200, 630).webp({ quality: 84 }).toFile(path.join(out, `${slug}.webp`));
  }
  console.log(`${slugs.length} share images written to public/blog/og/`);
  await browser.close();
})();
