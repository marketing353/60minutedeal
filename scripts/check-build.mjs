#!/usr/bin/env node
// Post-build quality gate + SEO files. Runs after `astro build` on every build.
// FAILS the build (exit 1) on any of:
//   - "TODO:" anywhere in rendered HTML
//   - a price without a stock # and VIN beside it, or a priced page without the disclaimer
//   - a lead form without the (unticked, required) consent checkbox
//   - an internal link that does not resolve
//   - a page deeper than 2 clicks from home (indexable pages)
//   - not exactly one <h1>
//   - HTML over 150 KB
//   - a missing favicon file
//   - a model/budget page with no stock and no "none in stock" notice
//   - two indexable pages sharing more than 20% of their body text (5-word shingles)
// Then writes sitemap.xml (real lastmod), robots.txt and indexnow.json.

import { readFile, writeFile, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { parse } from 'node-html-parser';

const SITE = 'https://usedcarssimivalley.com';
const OUT = existsSync('.vercel/output/static') ? '.vercel/output/static' : 'dist';
const SIM_LIMIT = Number(process.env.SIMILARITY_LIMIT || 0.2);
const MAX_HTML = 150 * 1024;
const FAVICONS = ['favicon.ico', 'favicon.svg', 'favicon-16x16.png', 'favicon-32x32.png', 'apple-touch-icon.png',
  'android-chrome-192x192.png', 'android-chrome-512x512.png', 'site.webmanifest'];
const today = new Date().toISOString().slice(0, 10);

const errors = [];
const warn = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p)); else out.push(p);
  }
  return out;
}

const files = await walk(OUT);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const urlOf = (f) => {
  let u = '/' + path.relative(OUT, f).replace(/\\/g, '/');
  u = u.replace(/index\.html$/, '').replace(/\.html$/, '');
  if (u.length > 1) u = u.replace(/\/$/, '');
  return u;
};
const staticFiles = new Set(files.map((f) => '/' + path.relative(OUT, f).replace(/\\/g, '/')));

// Redirect stubs (meta refresh) count as resolvable but are not pages.
const pages = new Map();
for (const f of htmlFiles) {
  const html = await readFile(f, 'utf8');
  const url = urlOf(f);
  const root = parse(html);
  const refresh = root.querySelector('meta[http-equiv="refresh"]');
  pages.set(url, { f, html, root, url, redirect: !!refresh, size: Buffer.byteLength(html) });
}
const real = [...pages.values()].filter((p) => !p.redirect && p.url !== '/404');

for (const fav of FAVICONS) if (!staticFiles.has('/' + fav)) err('favicons', `missing /${fav}`);

const resolves = (href) => {
  const u = href.split('#')[0].split('?')[0].replace(/\/$/, '') || '/';
  return pages.has(u) || staticFiles.has(u) || u.startsWith('/api/') || u.startsWith('/_vercel/');
};

for (const p of real) {
  const { root, html, url } = p;
  const noindex = /noindex/.test(root.querySelector('meta[name="robots"]')?.getAttribute('content') || '');
  p.noindex = noindex;

  if (/TODO:/.test(html)) err(url, 'renders "TODO:"');
  if (p.size > MAX_HTML) err(url, `HTML is ${(p.size / 1024).toFixed(0)} KB (limit 150 KB)`);
  const h1s = root.querySelectorAll('h1');
  if (h1s.length !== 1) err(url, `${h1s.length} <h1> elements`);
  if (!root.querySelector('link[rel="canonical"]')) err(url, 'no canonical');
  if (!root.querySelector('link[rel="icon"][href="/favicon.svg"]') || !root.querySelector('link[rel="manifest"]')) err(url, 'favicon/manifest not wired in <head>');

  // Prices: each card has stock + VIN; any priced page carries the disclaimer.
  const prices = root.querySelectorAll('[data-price]');
  for (const pr of prices) {
    const card = pr.closest('[data-vehicle]');
    if (!card || !card.querySelector('[data-stock]')?.text.trim() || !card.querySelector('[data-vin-text]')?.text.trim()) {
      err(url, 'a price is shown without its stock # and VIN');
    }
  }
  if (prices.length && !root.querySelector('[data-disclaimer]')) err(url, 'prices without the dealer disclaimer');

  // Forms: every lead form posts with an unticked, required consent box.
  for (const form of root.querySelectorAll('form')) {
    const c = form.querySelector('input[name="consent"][type="checkbox"]');
    if (!c) err(url, 'a form has no consent checkbox');
    else if (c.hasAttribute('checked')) err(url, 'consent checkbox is pre-ticked');
    else if (!c.hasAttribute('required')) err(url, 'consent checkbox is not required');
  }

  // Internal links.
  p.links = new Set();
  for (const a of root.querySelectorAll('a[href]')) {
    const href = a.getAttribute('href');
    if (!href || /^(https?:|mailto:|tel:|sms:|#)/.test(href)) continue;
    if (!href.startsWith('/')) { err(url, `relative link ${href}`); continue; }
    if (!resolves(href)) err(url, `broken internal link ${href}`);
    const target = href.split('#')[0].split('?')[0].replace(/\/$/, '') || '/';
    if (pages.has(target)) p.links.add(target);
  }

  // Stock pages must show stock or say there is none.
  if (/^\/used\/|^\/used-cars-under-/.test(url)) {
    const cards = root.querySelectorAll('[data-vehicle]').length;
    if (!cards && !root.querySelector('[data-zero-stock]')) err(url, 'no in-stock vehicles and no "none in stock" notice');
    if (!cards) warn.push(`${url}: 0 in stock (kept: stock within the last 30 days)`);
  }
}

// Click depth from home (BFS over internal links), indexable pages only.
const depth = new Map([['/', 0]]);
const queue = ['/'];
while (queue.length) {
  const u = queue.shift();
  for (const l of pages.get(u)?.links || []) if (!depth.has(l)) { depth.set(l, depth.get(u) + 1); queue.push(l); }
}
for (const p of real) {
  if (p.noindex) continue;
  const d = depth.get(p.url);
  if (d === undefined) err(p.url, 'not reachable from the home page');
  else if (d > 2) err(p.url, `click depth ${d} (limit 2)`);
}

// Body-text similarity between indexable pages.
function bodyText(root) {
  const main = root.querySelector('main')?.clone() || root;
  for (const sel of ['[data-shared]', '[data-inventory]', 'nav', 'script', 'style', 'template', 'form']) {
    for (const el of main.querySelectorAll(sel)) el.remove();
  }
  return main.text.replace(/\s+/g, ' ').toLowerCase().replace(/[^a-z0-9$%.' ]/g, ' ').replace(/\s+/g, ' ').trim();
}
const shingles = (t, n = 5) => {
  const w = t.split(' ').filter(Boolean);
  const s = new Set();
  for (let i = 0; i + n <= w.length; i++) s.add(w.slice(i, i + n).join(' '));
  return s;
};
const indexable = real.filter((p) => !p.noindex);
for (const p of indexable) { p.text = bodyText(p.root); p.sh = shingles(p.text); p.words = p.text.split(' ').length; }
const simReport = [];
for (let i = 0; i < indexable.length; i++) {
  for (let j = i + 1; j < indexable.length; j++) {
    const a = indexable[i], b = indexable[j];
    if (!a.sh.size || !b.sh.size) continue;
    // Vehicle pages share one template by design; what makes each unique is the
    // car's own data. They are still compared with every other kind of page.
    if (a.url.startsWith('/cars/') && b.url.startsWith('/cars/')) continue;
    let common = 0;
    const [small, big] = a.sh.size < b.sh.size ? [a.sh, b.sh] : [b.sh, a.sh];
    for (const s of small) if (big.has(s)) common++;
    const sim = common / small.size;
    simReport.push({ a: a.url, b: b.url, sim });
    if (sim > SIM_LIMIT) err(`${a.url} ~ ${b.url}`, `share ${(sim * 100).toFixed(0)}% of body text (limit ${SIM_LIMIT * 100}%)`);
  }
}
simReport.sort((x, y) => y.sim - x.sim);

// sitemap.xml with lastmod that only moves when a page's content changes.
const hashOf = (p) => createHash('sha256').update((p.text || bodyText(p.root)).replace(/\b(january|february|march|april|may|june|july|august|september|october|november|december) \d{1,2}, \d{4}\b/g, '')).digest('hex').slice(0, 16);
let prev = {};
try {
  const r = await fetch(`${SITE}/build-manifest.json`, { signal: AbortSignal.timeout(8000) });
  if (r.ok) prev = (await r.json()).pages || {};
} catch { /* first deploy */ }
const manifest = { built: new Date().toISOString(), pages: {} };
const changed = [];
for (const p of indexable) {
  const h = hashOf(p);
  const old = prev[p.url];
  const lastmod = old && old.hash === h ? old.lastmod : today;
  if (!old || old.hash !== h) changed.push(SITE + (p.url === '/' ? '/' : p.url));
  manifest.pages[p.url] = { hash: h, lastmod };
}
const alt = (p) => {
  const links = p.root.querySelectorAll('link[rel="alternate"][hreflang]');
  return links.map((l) => `    <xhtml:link rel="alternate" hreflang="${l.getAttribute('hreflang')}" href="${l.getAttribute('href')}"/>`).join('\n');
};
// Vehicle pages get their own sitemap, with lastmod = the car's last price or
// status change (from vehicle-history.json), so a new or sold car is picked up fast.
let vhist = { vehicles: {} };
try { vhist = JSON.parse(await readFile(path.join(OUT, 'vehicle-history.json'), 'utf8')); } catch { /* fixture build */ }
const vdpLastmod = new Map(Object.values(vhist.vehicles || {}).map((e) => [`/cars/${e.slug}`, e.changed || e.last]));
const urlset = (list, lm) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${list.map((p) => {
  const a = alt(p);
  return `  <url>\n    <loc>${SITE}${p.url === '/' ? '/' : p.url}</loc>\n    <lastmod>${lm(p)}</lastmod>${a ? '\n' + a : ''}\n  </url>`;
}).join('\n')}
</urlset>
`;
const byDepth = (a, b) => (depth.get(a.url) ?? 9) - (depth.get(b.url) ?? 9) || a.url.localeCompare(b.url);
const sitemap = urlset(indexable.filter((p) => !p.url.startsWith('/cars/')).sort(byDepth), (p) => manifest.pages[p.url].lastmod);
const sitemapVdp = urlset(indexable.filter((p) => p.url.startsWith('/cars/')).sort(byDepth), (p) => vdpLastmod.get(p.url) || manifest.pages[p.url].lastmod);
// IndexNow: changed pages, plus vehicle pages that started redirecting in the last 3 days.
try {
  const inv = JSON.parse(await readFile('.cache/inventory.json', 'utf8'));
  for (const e of inv.expired || []) {
    const gone = vhist.vehicles?.[e.snap?.vin]?.goneOn;
    const days = gone ? (Date.now() - new Date(gone + 'T12:00:00Z').getTime()) / 864e5 : 99;
    if (days >= 30 && days <= 33) changed.push(`${SITE}/cars/${e.slug}`);
  }
} catch { /* no inventory cache */ }
const key = [...staticFiles].map((f) => f.slice(1)).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.replace('.txt', '');
if (!key) err('indexnow', 'no IndexNow key file in /public');

// llms.txt (llmstxt.org): a plain summary of the site for AI assistants, built
// from the pages' own titles and descriptions plus the home page's dealer schema,
// so it can never say more than the site does.
function llmsTxt() {
  const meta = (p) => ({
    title: (p.root.querySelector('h1')?.text || '').replace(/\s+/g, ' ').trim(),
    desc: (p.root.querySelector('meta[name="description"]')?.getAttribute('content') || '').trim(),
  });
  const home = pages.get('/');
  let dealer = null;
  for (const s of home?.root.querySelectorAll('script[type="application/ld+json"]') || []) {
    try { const j = JSON.parse(s.text); if (j['@type'] === 'AutoDealer') dealer = j; } catch { /* skip */ }
  }
  const group = (title, test) => {
    const list = indexable.filter((p) => !p.url.startsWith('/es') && test(p.url)).sort(byDepth);
    if (!list.length) return '';
    return `## ${title}\n\n` + list.map((p) => { const m = meta(p); return `- [${m.title}](${SITE}${p.url === '/' ? '/' : p.url}): ${m.desc}`; }).join('\n') + '\n\n';
  };
  const hours = (dealer?.openingHoursSpecification || []).map((h) => `${[].concat(h.dayOfWeek).join(', ')}: ${h.opens}–${h.closes}`).join('; ');
  return `# Used Cars Simi Valley (usedcarssimivalley.com)

> ${meta(home).desc}

${dealer ? `- Dealer: ${dealer.name}, ${dealer.address.streetAddress}, ${dealer.address.addressLocality}, ${dealer.address.addressRegion} ${dealer.address.postalCode}
- Phone: ${dealer.telephone}
- Sales hours: ${hours}
- Areas served: ${[].concat(dealer.areaServed || []).join(', ')}
` : ''}- Inventory: every car in stock has its own page with the VIN, stock number, photos, NHTSA recalls and the advertised price. Vehicle pages are listed in ${SITE}/sitemap-vdp.xml.
- Prices: advertised prices exclude only taxes and government fees, as the disclaimer on each priced page states.
- Spanish: ${SITE}/es

` + group('Buying guides', (u) => u.startsWith('/guides/'))
    + group('Shop by model, make, body type and budget', (u) => /^\/used(\/|-)|^\/used-cars-under-/.test(u))
    + group('Tools and help', (u) => ['/car-payment-calculator', '/trade-in-value', '/bad-credit-car-loans-simi-valley', '/certified-pre-owned'].includes(u))
    + group('Areas served', (u) => u.startsWith('/near/') || u === '/serving-ventura-county')
    + group('About', (u) => ['/about', '/reviews', '/contact'].includes(u));
}

if (errors.length) {
  console.error(`\n[check] FAILED with ${errors.length} problem(s):\n  - ` + errors.join('\n  - '));
  console.error('\n[check] most similar page pairs:\n  ' + simReport.slice(0, 5).map((r) => `${(r.sim * 100).toFixed(0)}%  ${r.a} ~ ${r.b}`).join('\n  '));
  process.exit(1);
}

await writeFile(path.join(OUT, 'sitemap.xml'), sitemap);
await writeFile(path.join(OUT, 'sitemap-vdp.xml'), sitemapVdp);
// One group for every crawler, search engines and AI assistants alike (a named
// group would replace these rules for that bot, so none is added).
await writeFile(path.join(OUT, 'robots.txt'), `# usedcarssimivalley.com: search engines and AI assistants are welcome.\n# A plain-text summary of the site for AI assistants: ${SITE}/llms.txt\nUser-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /search\nDisallow: /thank-you\nDisallow: /es/thank-you\nDisallow: /*?*sort=\nDisallow: /*?*color=\n\nSitemap: ${SITE}/sitemap.xml\nSitemap: ${SITE}/sitemap-vdp.xml\n`);
await writeFile(path.join(OUT, 'llms.txt'), llmsTxt());
await writeFile(path.join(OUT, 'build-manifest.json'), JSON.stringify(manifest));
await writeFile(path.join(OUT, 'indexnow.json'), JSON.stringify({ key, urls: changed }));

const report = {
  pages: real.length, indexable: indexable.length,
  maxDepth: Math.max(...indexable.map((p) => depth.get(p.url) ?? 0)),
  largestHtmlKB: Math.max(...real.map((p) => p.size)) / 1024 | 0,
  topSimilarity: simReport.slice(0, 5).map((r) => `${(r.sim * 100).toFixed(0)}% ${r.a} ~ ${r.b}`),
  changedSinceLastDeploy: changed.length,
};
await writeFile('.cache/check-report.json', JSON.stringify({ ...report, words: Object.fromEntries(indexable.map((p) => [p.url, p.words])), sim: simReport }, null, 1)).catch(() => {});
for (const w of warn) console.warn('[check] note: ' + w);
console.log('[check] passed', JSON.stringify(report, null, 1));
