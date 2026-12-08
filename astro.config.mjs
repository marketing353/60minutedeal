import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync, existsSync } from 'node:fs';
import { MODELS, MAKES, HISTORY_WINDOW_DAYS, modelFor, makeFor } from './src/data/catalog.mjs';

// Redirects that depend on the inventory, computed from what the sync wrote
// (scripts/fetch-inventory.mjs runs before `astro build`):
//   - a vehicle page 30 days after the car left the feed -> its model page if that
//     model is in stock, else its make hub (brief §5.1)
//   - a model page with no stock for 60 days -> its make hub (brief §4)
function inventoryRedirects() {
  const out = {};
  const inv = existsSync('.cache/inventory.json') ? JSON.parse(readFileSync('.cache/inventory.json', 'utf8')) : null;
  const hist = existsSync('public/stock-history.json') ? JSON.parse(readFileSync('public/stock-history.json', 'utf8')) : { models: {} };
  if (!inv) return out;
  const live = inv.vehicles || [];
  const makeSlug = (label) => (MAKES.find((m) => m.label === label) || MAKES.find((m) => m.slug === 'other')).slug;
  for (const m of MODELS) {
    if (live.some(m.match)) continue;
    const seen = hist.models?.[m.slug];
    const stale = !seen || (Date.now() - new Date(seen + 'T12:00:00Z').getTime()) / 864e5 > HISTORY_WINDOW_DAYS;
    if (stale) out[`/used/${m.slug}`] = { status: 301, destination: `/used/${makeSlug(m.make)}` };
  }
  const liveSlugs = new Set(live.map((v) => v.slug));
  for (const e of inv.expired || []) {
    if (!e.slug || liveSlugs.has(e.slug)) continue;
    const s = e.snap || {};
    const model = modelFor(s);
    const to = model && live.some(model.match) ? `/used/${model.slug}` : `/used/${(makeFor(s) || MAKES[4]).slug}`;
    out[`/cars/${e.slug}`] = { status: 301, destination: to };
  }
  return out;
}

// One host: https://usedcarssimivalley.com (non-www). www is 301'd to it in
// vercel.json and in the Vercel domain settings.
export default defineConfig({
  site: 'https://usedcarssimivalley.com',
  output: 'static',
  trailingSlash: 'never',
  build: { inlineStylesheets: 'always' },
  adapter: vercel({ webAnalytics: { enabled: false } }),
  compressHTML: true,
  prefetch: false,
  redirects: {
    // URLs from the previous site, so old links and ads keep landing somewhere useful.
    '/ram-jeep-dodge-chrysler': '/',
    '/gracias': '/es/thank-you',
    ...inventoryRedirects(),
  },
  vite: { plugins: [tailwindcss()] },
});
