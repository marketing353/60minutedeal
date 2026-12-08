#!/usr/bin/env node
// Pulls the dealer's live used inventory at build time and writes
// .cache/inventory.json, plus public/stock-history.json (which models and price
// bands had stock on which day, so a page survives 30 days without stock).
//
// Source, in order of preference:
//   1. INVENTORY_FIXTURE=path  test data. Refused on a production build.
//   2. The dealer's own website (DealerOn), authorised by the dealer: the used
//      search results give the VDP URLs, and each VDP carries the vehicle's
//      structured data (VIN, stock #, price, miles, photos, CPO flag).
//
// A production build FAILS rather than ship stale or empty inventory: Vercel
// keeps serving the last good deploy, which is the safe outcome.
//
// Flags: --allow-cache  reuse .cache/inventory.json if it is < 24 h old (dev).

import { mkdir, readFile, writeFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'node-html-parser';
import { MODELS, BUDGETS, HISTORY_WINDOW_DAYS, modelFor, vehicleSlug, INDEX_FLOOR } from '../src/data/catalog.mjs';
import { loadVehicleHistory, applySync, offSale, savePhotos, decodeVins, fetchRecalls, fetchComplaints, recallKey, alert } from './lib/enrich.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const CACHE = path.join(ROOT, '.cache', 'inventory.json');
const HISTORY_OUT = path.join(ROOT, 'public', 'stock-history.json');
const VHIST_OUT = path.join(ROOT, 'public', 'vehicle-history.json');
const PUBLIC = path.join(ROOT, 'public');

const DEALER_ORIGIN = process.env.DEALER_SITE_ORIGIN || 'https://www.simivalleychryslerdodgejeepram.com';
const SITE_URL = process.env.SITE_URL || 'https://usedcarssimivalley.com';
const IS_PROD = process.env.VERCEL_ENV === 'production';
const UA = 'usedcarssimivalley.com inventory sync (authorised by the dealer)';

const args = new Set(process.argv.slice(2));
const today = new Date().toISOString().slice(0, 10);

function log(...a) { console.log('[inventory]', ...a); }
function fail(msg) { console.error(`[inventory] FAILED: ${msg}`); process.exit(1); }

async function get(url, tries = 3) {
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 25000);
      const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'text/html' }, signal: ctl.signal });
      clearTimeout(t);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.text();
    } catch (e) {
      last = e;
      await new Promise((res) => setTimeout(res, 1000 * (i + 1)));
    }
  }
  throw new Error(`${url}: ${last && last.message}`);
}

function jsonLd(html) {
  const out = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { out.push(JSON.parse(m[1])); } catch { /* skip malformed block */ }
  }
  return out;
}

async function listVdpUrls() {
  const urls = new Map();
  for (let page = 1; page <= 30; page++) {
    const html = await get(`${DEALER_ORIGIN}/searchused.aspx${page > 1 ? `?pt=${page}` : ''}`);
    const list = jsonLd(html).find((b) => b['@type'] === 'ItemList');
    const items = (list && list.itemListElement) || [];
    let added = 0;
    for (const it of items) {
      if (it.identifier && it.url && !urls.has(it.identifier)) { urls.set(it.identifier, it.url); added++; }
    }
    if (!added || !/rel="next"/.test(html)) break;
  }
  return urls;
}

const num = (s) => {
  const n = Number(String(s ?? '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 0;
};

// Feeds shout some makes ("RAM"). Keep real acronyms (BMW, GMC) as they are.
const KEEP_CAPS = new Set(['BMW', 'GMC', 'MINI', 'FIAT', 'KIA']);
const normMake = (m) => (m.length > 3 && m === m.toUpperCase() && !KEEP_CAPS.has(m)) || m === 'RAM'
  ? m.charAt(0) + m.slice(1).toLowerCase() : m;

export function parseVdp(html, url) {
  const root = parse(html, { comment: false });
  const el = root.querySelector('[data-vehicle-information]');
  if (!el) throw new Error('no data-vehicle-information block');
  const a = (k) => (el.getAttribute(`data-${k}`) || '').trim();
  const blocks = jsonLd(html);
  const product = blocks.find((b) => b['@type'] === 'Product') || {};
  const vehicle = blocks.find((b) => b['@type'] === 'Vehicle') || {};

  const vin = a('vin');
  const price = num(product.offers && product.offers.price) || num(vehicle.offers && vehicle.offers.price)
    || num(a('dotagging-item-price'));
  const description = String(product.description || vehicle.description || '');
  const disclaimer = (description.split(/DISCLAIMER:\s*/i)[1] || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  // The dealer's own pricing sentences from the VDP footer disclaimer
  // ("Price includes ... Price does not include ... subject to prior sale.").
  const footer = (root.querySelector('.vehicleDisclaimer')?.text || '').replace(/\s+/g, ' ');
  const pm = footer.match(/(?<!Net )Price includes \$.*?(?:subject to prior sale\.|tire fee\.)/);
  const priceDisclaimer = pm ? pm[0].trim() : '';

  // The dealer's price build-up (base64 "Selling Price:23667.0;calc_INTERNET PRICE:23839.0;..."),
  // used for the price parity check: advertised price = selling price + doc + EVR + smog.
  const priceLib = {};
  try {
    for (const part of Buffer.from(a('pricelib'), 'base64').toString('utf8').split(';')) {
      const [k, val] = part.split(':');
      if (k && val !== undefined) priceLib[k.trim().replace(/^(calc_|reff_)/, '')] = Number(val);
    }
  } catch { /* no price data */ }
  const highlights = root.querySelectorAll('.bottom-block__item--highlights li')
    .map((li) => li.text.replace(/\s+/g, ' ').trim()).filter((t) => t && t.length < 60).slice(0, 16);
  const carfaxUrl = root.querySelector('a[data-loc="carfax"]')?.getAttribute('href') || '';
  const fullDesc = description.split(/DISCLAIMER:/i)[0];
  const carfax = {
    url: /^https:\/\/www\.carfax\.com\//.test(carfaxUrl) ? carfaxUrl : '',
    oneOwner: /CARFAX One-Owner/i.test(fullDesc),
    clean: /Clean CARFAX/i.test(fullDesc),
  };

  const photoNums = new Set();
  const re = new RegExp(`/inventoryphotos/(\\d+)/${vin.toLowerCase()}/ip/(\\d+)\\.jpg`, 'g');
  let photoDealer = '';
  for (const m of html.matchAll(re)) { photoDealer = m[1]; photoNums.add(Number(m[2])); }
  const photos = [...photoNums].sort((x, y) => x - y).slice(0, 8)
    .map((n) => `${DEALER_ORIGIN}/inventoryphotos/${photoDealer}/${vin.toLowerCase()}/ip/${n}.jpg`);

  return {
    vin,
    stock: a('stocknum'),
    year: num(a('year')),
    make: normMake(a('make')),
    model: a('model'),
    trim: a('trim'),
    name: a('name') || product.name || '',
    body: a('dotagging-item-body-type') || vehicle.bodyType || '',
    bodyStyle: a('bodystyle'),
    drivetrain: a('drivetrain'),
    transmission: a('trans'),
    engine: a('engine'),
    fuel: a('fueltype'),
    extColor: a('extcolor'),
    intColor: a('intcolor'),
    mpgCity: num(a('mpgcity')) || null,
    mpgHwy: num(a('mpghwy')) || null,
    miles: num(a('odometer')),
    price,
    cpo: /^true$/i.test(a('cpo')),
    inStock: /^true$/i.test(a('instock')),
    inTransit: /^true$/i.test(a('intransit')),
    inventoryDate: a('dotagging-item-inventory-date').replace(/\//g, '-'),
    vdpUrl: product.url || url,
    photos,
    disclaimer,
    priceDisclaimer,
    priceLib,
    highlights,
    carfax,
  };
}

// Price parity (brief §6.5): the price we advertise must equal the dealer's own
// build-up of its internet price for the same VIN. A mismatch is a legal
// problem (Vehicle Code 11713.1), so the car is withheld and a person is told.
export function parityProblem(v) {
  const L = v.priceLib || {};
  if (!L['INTERNET PRICE']) return null; // nothing to compare against
  const expected = L['INTERNET PRICE'];
  const sum = (L['Selling Price'] || 0) + (L['Dealer Doc Fee'] || 0) + (L['EVR_fee'] || 0) + (L['Smog Check'] || 0);
  if (Math.abs(expected - v.price) > 1) return `${v.vin} (stock ${v.stock}): advertised $${v.price} but the dealer's internet price is $${expected}`;
  if (L['Selling Price'] && Math.abs(sum - expected) > 1) return `${v.vin} (stock ${v.stock}): internet price $${expected} is not selling price + doc + EVR + smog ($${sum})`;
  return null;
}

async function pool(items, n, fn) {
  const out = [];
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); }
  }));
  return out;
}

async function fromDealerSite() {
  const urls = await listVdpUrls();
  log(`search results list ${urls.size} used vehicles`);
  if (!urls.size) throw new Error('the used search page listed no vehicles');
  const errors = [];
  const rows = await pool([...urls.entries()], 4, async ([vin, url]) => {
    try { return parseVdp(await get(url), url); } catch (e) { errors.push(`${vin}: ${e.message}`); return null; }
  });
  if (errors.length) log(`${errors.length} vehicle page(s) could not be read:\n  ` + errors.join('\n  '));
  if (errors.length > urls.size * 0.2) throw new Error(`too many vehicle pages failed (${errors.length}/${urls.size})`);
  return rows.filter(Boolean);
}

// Most common disclaimer across the inventory = the dealer's standard text.
function dealerDisclaimer(vehicles, key = 'disclaimer') {
  const counts = new Map();
  for (const v of vehicles) if (v[key]) counts.set(v[key], (counts.get(v[key]) || 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || '';
}

// Only vehicles we can advertise lawfully: in stock, priced, with a stock #/VIN.
const advertisable = (v) => v.inStock && !v.inTransit && v.price > 0 && (v.stock || v.vin) && v.year && v.make;

async function updateHistory(vehicles) {
  let prev = { models: {}, budgets: {} };
  try {
    const r = await fetch(`${SITE_URL}/stock-history.json`, { headers: { 'User-Agent': UA } });
    if (r.ok) prev = await r.json();
  } catch { /* first deploy, or the live site is down: start fresh */ }
  if (!prev.models) prev = { models: {}, budgets: {} };
  const cutoff = new Date(Date.now() - 400 * 864e5).toISOString().slice(0, 10);
  const hist = { updated: today, windowDays: HISTORY_WINDOW_DAYS, models: {}, budgets: {} };
  for (const [k, d] of Object.entries(prev.models || {})) if (d >= cutoff) hist.models[k] = d;
  for (const [k, d] of Object.entries(prev.budgets || {})) if (d >= cutoff) hist.budgets[k] = d;
  for (const v of vehicles) {
    const m = modelFor(v);
    if (m) hist.models[m.slug] = today;
    for (const b of BUDGETS) if (v.price <= b) hist.budgets[b] = today;
  }
  await writeFile(HISTORY_OUT, JSON.stringify(hist, null, 2) + '\n');
  return hist;
}

async function main() {
  await mkdir(path.dirname(CACHE), { recursive: true });

  if (process.env.INVENTORY_FIXTURE) {
    if (IS_PROD) fail('INVENTORY_FIXTURE is test data and is refused on a production build.');
    const data = JSON.parse(await readFile(path.resolve(ROOT, process.env.INVENTORY_FIXTURE), 'utf8'));
    log(`using fixture ${process.env.INVENTORY_FIXTURE} (${data.vehicles.length} vehicles)`);
    await finish(data, { fixture: true });
    return;
  }

  if (args.has('--allow-cache') && existsSync(CACHE)) {
    const s = await stat(CACHE);
    if (Date.now() - s.mtimeMs < 864e5) { log('reusing .cache/inventory.json (< 24 h old)'); return; }
  }

  let all;
  try {
    all = await fromDealerSite();
  } catch (e) {
    if (!IS_PROD && existsSync(CACHE)) { log(`fetch failed (${e.message}); using the cached copy for this non-production build`); return; }
    fail(e.message);
  }
  const vehicles = all.filter(advertisable);
  const dropped = all.length - vehicles.length;
  if (vehicles.length < 5) fail(`only ${vehicles.length} advertisable vehicles; refusing to publish a near-empty site`);
  // A price must never appear without the dealer's pricing disclaimer.
  if (!dealerDisclaimer(vehicles, 'priceDisclaimer')) fail('could not read the dealer\'s price disclaimer ("Price includes ...") from its vehicle pages');

  // Price parity: withhold any car whose advertised price doesn't reconcile.
  const parity = vehicles.map(parityProblem).filter(Boolean);
  const priced = vehicles.filter((v) => !parityProblem(v));
  if (parity.length) await alert(`${parity.length} vehicle price(s) failed the parity check and were withheld`, parity);
  if (priced.length < 5) fail(`only ${priced.length} vehicles passed the price parity check`);

  const data = {
    fetchedAt: new Date().toISOString(),
    source: `${DEALER_ORIGIN}/searchused.aspx`,
    disclaimer: dealerDisclaimer(vehicles),
    priceDisclaimer: dealerDisclaimer(vehicles, 'priceDisclaimer'),
    parityWithheld: parity,
    vehicles: priced.sort((a, b) => a.price - b.price),
  };
  log(`${priced.length} advertisable (${dropped} skipped: not in stock, in transit, or unpriced; ${parity.length} withheld on price parity)`);
  await finish(data, {});
}

// Shared by live and fixture builds: history, enrichment, photos, output files.
async function finish(data, { fixture }) {
  const vehicles = data.vehicles;
  for (const v of vehicles) v.slug = vehicleSlug(v);

  // Vehicle history + sold rules. A fixture build never touches the live history's
  // sold state beyond this run (nothing is deployed from it in production).
  const vh = fixture ? { updated: '', syncs: 0, vehicles: {}, decode: {}, recalls: {} } : await loadVehicleHistory(SITE_URL);
  const { history, problems } = applySync(vh, vehicles);
  if (problems.length) {
    await alert('Inventory feed looks broken', problems);
    if (IS_PROD) fail(problems.join(' '));
  }

  // Enrichment. Failures here never block a build: the pages say what is unknown.
  history.decode = history.decode || {};
  history.recalls = history.recalls || {};
  await decodeVins(vehicles, history.decode);
  const { showing, expired } = offSale(history);
  const offSaleVehicles = showing.map((e) => ({ ...e.snap, slug: e.slug, status: e.status, goneOn: e.goneOn, prices: e.prices }));
  await decodeVins(offSaleVehicles, history.decode);
  await fetchRecalls([...vehicles, ...offSaleVehicles], history.recalls);
  const ph = await savePhotos(vehicles, PUBLIC);
  log(`photos: ${ph.ok} copied to /photos, ${ph.failed} left on the dealer CDN`);

  // Model-year pages (>= 3 of one model and year): NHTSA complaint counts.
  const groups = {};
  for (const v of vehicles) {
    const m = modelFor(v);
    if (m) (groups[`${m.slug}|${v.year}`] ||= []).push(v);
  }
  const yearKeys = Object.entries(groups).filter(([, l]) => l.length >= INDEX_FLOOR.year).map(([, l]) => recallKey(l[0]));
  const complaints = await fetchComplaints([...new Set(yearKeys)]);

  for (const v of vehicles) {
    const e = history.vehicles[v.vin];
    v.firstSeen = e.first; v.changed = e.changed; v.prices = e.prices;
  }
  data.recalls = Object.fromEntries([...vehicles, ...offSaleVehicles].map((v) => [v.recallKey, history.recalls[v.recallKey]]).filter(([, r]) => r));
  data.complaints = complaints;
  data.offSale = offSaleVehicles;
  data.expired = expired.map((e) => ({ slug: e.slug, snap: e.snap }));
  data.fixture = !!fixture;

  await writeFile(CACHE, JSON.stringify(data, null, 2));
  await writeFile(VHIST_OUT, JSON.stringify(history) + '\n');
  const hist = await updateHistory(vehicles);
  const byModel = MODELS.map((m) => `${m.slug}:${vehicles.filter(m.match).length}`).join(' ');
  log(`by model ${byModel}`);
  log(`off sale (page still up): ${offSaleVehicles.length}; redirected: ${expired.length}; year pages: ${yearKeys.length}`);
  log(`history models ${Object.keys(hist.models).length}, budgets ${Object.keys(hist.budgets).join(',')}`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
