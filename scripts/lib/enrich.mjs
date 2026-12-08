// Inventory enrichment, run by scripts/fetch-inventory.mjs on every sync:
//   - vehicle history: first/last seen, price history, the 2-misses-in-a-row
//     sold rule and the "more than 30% vanished" broken-feed guard
//   - our own WebP copies of the dealer's photos (no hot-linking)
//   - VIN decode (NHTSA vPIC) and model-year recalls / complaints (NHTSA)
//   - an alert email for anything a person must look at (Resend, optional)
//
// State that must survive between builds lives in public/vehicle-history.json
// and is read back from the live site on the next build (as stock-history.json is).

import { mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { vehicleSlug, SOLD_PAGE_DAYS } from '../../src/data/catalog.mjs';

const UA = 'usedcarssimivalley.com inventory sync (authorised by the dealer)';
const DAY = 864e5;
const today = () => new Date().toISOString().slice(0, 10);
const daysBetween = (a, b) => Math.round((new Date(b + 'T12:00:00Z') - new Date(a + 'T12:00:00Z')) / DAY);
const log = (...a) => console.log('[inventory]', ...a);

async function getJson(url, init = {}, tries = 3) {
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { ...init, headers: { 'User-Agent': UA, Accept: 'application/json', ...(init.headers || {}) }, signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.json();
    } catch (e) { last = e; await new Promise((res) => setTimeout(res, 800 * (i + 1))); }
  }
  throw new Error(`${url}: ${last && last.message}`);
}

async function pool(items, n, fn) {
  const out = [];
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); }
  }));
  return out;
}

// ---------------------------------------------------------------------------
// Vehicle history

// What we keep about a car after it leaves the feed: enough to render its Sold
// page and to keep the record of what was advertised (CARS Act: 2 years).
const SNAP_KEYS = ['vin', 'stock', 'year', 'make', 'model', 'trim', 'body', 'bodyStyle', 'fuel', 'drivetrain',
  'engine', 'transmission', 'extColor', 'intColor', 'miles', 'price', 'cpo'];
const snap = (v) => Object.fromEntries(SNAP_KEYS.map((k) => [k, v[k]]));
const KEEP_DAYS = 730;

export async function loadVehicleHistory(siteUrl) {
  try {
    const r = await fetch(`${siteUrl}/vehicle-history.json`, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(15000) });
    if (r.ok) {
      const h = await r.json();
      if (h && h.vehicles) return h;
    }
  } catch { /* first deploy or site down */ }
  return { updated: '', syncs: 0, vehicles: {}, decode: {}, recalls: {} };
}

/**
 * Applies this sync to the history.
 * Returns { history, problems } where problems is a list of strings a person
 * must see (the caller decides whether they fail the build).
 */
export function applySync(history, vehicles) {
  const d = today();
  const problems = [];
  const seen = new Set(vehicles.map((v) => v.vin));
  const H = history.vehicles;
  const prevActive = Object.values(H).filter((e) => e.status === 'active');
  const vanished = prevActive.filter((e) => !seen.has(e.vin));

  // Broken-feed guard: a real lot doesn't lose a third of its cars overnight.
  let freezeMisses = false;
  if (prevActive.length >= 10 && vanished.length / prevActive.length > 0.3) {
    problems.push(`${vanished.length} of ${prevActive.length} previously listed vehicles vanished from the feed at once (>30%). Suspect a broken feed; no car was marked sold.`);
    freezeMisses = true;
  }

  for (const v of vehicles) {
    const e = H[v.vin] || { vin: v.vin, first: d, prices: [] };
    e.slug = vehicleSlug(v);
    e.last = d;
    e.missed = 0;
    e.status = 'active';
    delete e.goneOn;
    e.snap = snap(v);
    const lastPrice = e.prices.length ? e.prices[e.prices.length - 1][1] : null;
    if (lastPrice !== v.price) { e.prices.push([d, v.price]); e.changed = d; }
    if (!e.changed) e.changed = d;
    H[v.vin] = e;
  }
  if (!freezeMisses) {
    for (const e of vanished) {
      e.missed = (e.missed || 0) + 1;
      if (!e.goneOn) { e.goneOn = d; e.changed = d; }
      // Gone from 1 sync: off sale at once (never advertised as in stock).
      // Gone from 2 in a row: confirmed sold. A car that comes back is active again.
      e.status = e.missed >= 2 ? 'sold' : 'unconfirmed';
    }
    // Cars already off sale keep counting misses until confirmed.
    for (const e of Object.values(H)) {
      if (e.status === 'unconfirmed' && !vanished.includes(e) && !seen.has(e.vin)) { e.missed += 1; if (e.missed >= 2) e.status = 'sold'; }
    }
  }
  // Drop records past the 2-year retention window.
  for (const [vin, e] of Object.entries(H)) {
    if (e.status !== 'active' && e.goneOn && daysBetween(e.goneOn, d) > KEEP_DAYS) delete H[vin];
  }
  history.updated = d;
  history.syncs = (history.syncs || 0) + 1;
  return { history, problems };
}

/** Off-sale cars whose page is still served (Sold), and those now redirected. */
export function offSale(history) {
  const d = today();
  const showing = [];
  const expired = [];
  for (const e of Object.values(history.vehicles)) {
    if (e.status === 'active' || !e.goneOn) continue;
    (daysBetween(e.goneOn, d) <= SOLD_PAGE_DAYS ? showing : expired).push(e);
  }
  return { showing, expired };
}

// ---------------------------------------------------------------------------
// Photos: copy the dealer's photos into our own static files as WebP.

export const PHOTO_WIDTHS = [480, 960];

export async function savePhotos(vehicles, publicDir, { max = 8 } = {}) {
  let sharp;
  try { sharp = (await import('sharp')).default; } catch { log('sharp not installed: photos stay on the dealer CDN'); return { ok: 0, failed: 0 }; }
  const jobs = [];
  for (const v of vehicles) v.photos.slice(0, max).forEach((src, i) => jobs.push({ v, src, i }));
  let ok = 0, failed = 0;
  const results = await pool(jobs, 8, async ({ v, src, i }) => {
    const dir = path.join(publicDir, 'photos', v.vin.toLowerCase());
    const files = PHOTO_WIDTHS.map((w) => path.join(dir, `${i + 1}-${w}.webp`));
    try {
      if (files.every((f) => existsSync(f))) { ok++; return { v, i, local: true }; }
      await mkdir(dir, { recursive: true });
      const r = await fetch(`${src}?width=1280`, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const buf = Buffer.from(await r.arrayBuffer());
      for (const [k, w] of PHOTO_WIDTHS.entries()) {
        await sharp(buf).resize({ width: w, height: Math.round(w * 0.75), fit: 'cover' }).webp({ quality: 72 }).toFile(files[k]);
      }
      ok++;
      return { v, i, local: true };
    } catch (e) {
      failed++;
      return { v, i, local: false, err: e.message };
    }
  });
  for (const v of vehicles) v.images = [];
  for (const r of results) {
    const base = `/photos/${r.v.vin.toLowerCase()}/${r.i + 1}`;
    r.v.images[r.i] = r.local
      ? { w480: `${base}-480.webp`, w960: `${base}-960.webp` }
      : { w480: `${r.v.photos[r.i]}?width=480`, w960: `${r.v.photos[r.i]}?width=960` };
  }
  for (const v of vehicles) v.images = v.images.filter(Boolean);
  return { ok, failed };
}

// ---------------------------------------------------------------------------
// NHTSA: VIN decode (vPIC), model-year recalls and complaints.

const DECODE_KEYS = ['Make', 'Model', 'ModelYear', 'Trim', 'Series', 'BodyClass', 'DriveType', 'EngineCylinders',
  'DisplacementL', 'EngineHP', 'EngineConfiguration', 'FuelTypePrimary', 'FuelTypeSecondary', 'ElectrificationLevel',
  'TransmissionStyle', 'TransmissionSpeeds', 'Doors', 'Seats', 'SeatRows', 'GVWR', 'PlantCity', 'PlantState',
  'PlantCountry', 'Manufacturer', 'BatteryKWh', 'Turbo', 'OtherEngineInfo'];

export async function decodeVins(vehicles, cache) {
  const todo = vehicles.map((v) => v.vin).filter((vin) => vin && !cache[vin]);
  for (let i = 0; i < todo.length; i += 50) {
    const batch = todo.slice(i, i + 50);
    try {
      const j = await getJson('https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVINValuesBatch/', {
        method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `format=json&data=${encodeURIComponent(batch.join(';'))}`,
      });
      for (const r of j.Results || []) {
        const out = {};
        for (const k of DECODE_KEYS) {
          const val = String(r[k] ?? '').trim();
          if (val && val !== 'Not Applicable' && val !== '0') out[k] = val;
        }
        if (r.VIN) cache[r.VIN] = out;
      }
    } catch (e) { log(`VIN decode failed for a batch: ${e.message}`); }
  }
  for (const v of vehicles) v.decoded = cache[v.vin] || null;
}

// NHTSA's recall database is keyed by make/model/model year, not VIN. Use the
// vPIC names (they match NHTSA's naming) and fall back to the feed's.
export const recallKey = (v) => {
  const make = (v.decoded?.Make || v.make).toUpperCase();
  const model = (v.decoded?.Model || v.model).toUpperCase();
  return `${v.year}|${make}|${model}`;
};

const firstSentences = (s, max = 320) => {
  const t = String(s || '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const dot = cut.lastIndexOf('. ');
  return (dot > 80 ? cut.slice(0, dot + 1) : cut.replace(/\s\S*$/, '') + '…');
};
const ddmmyyyy = (s) => { const m = String(s).match(/^(\d{2})\/(\d{2})\/(\d{4})$/); return m ? `${m[3]}-${m[2]}-${m[1]}` : s; };

// NHTSA answers HTTP 400 with {"Count":0,...} when a make/model/year has no
// records, so a 400 with a JSON body is an answer, not an error.
async function nhtsa(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: AbortSignal.timeout(30000) });
      const j = await r.json().catch(() => null);
      if (j && (r.ok || r.status === 400) && ('results' in j || 'Count' in j || 'count' in j)) return j.results || [];
      throw new Error(`HTTP ${r.status}`);
    } catch (e) { if (i === 2) throw e; await new Promise((res) => setTimeout(res, 800 * (i + 1))); }
  }
  return [];
}

// Model names to try, best first: vPIC's, the feed's, then the feed's first word
// ("CIVIC SI" -> "CIVIC", "3 Series" stays). The one that answered is recorded.
const modelNames = (v) => [...new Set([v.decoded?.Model, String(v.model).replace(new RegExp(`^${v.make}\\s+`, 'i'), ''),
  String(v.model).split(/\s+/)[0]].filter(Boolean).map((m) => m.toUpperCase()))];

export async function fetchRecalls(vehicles, cache, { maxAgeDays = 7 } = {}) {
  const d = today();
  const byKey = new Map();
  for (const v of vehicles) { v.recallKey = recallKey(v); if (!byKey.has(v.recallKey)) byKey.set(v.recallKey, v); }
  await pool([...byKey.entries()], 3, async ([key, v]) => {
    const c = cache[key];
    if (c && !c.stale && daysBetween(c.checked, d) < maxAgeDays) return;
    const [year, make] = key.split('|');
    try {
      let results = [], queried = '';
      for (const model of modelNames(v)) {
        queried = model;
        results = await nhtsa(`https://api.nhtsa.gov/recalls/recallsByVehicle?make=${encodeURIComponent(make)}&model=${encodeURIComponent(model)}&modelYear=${year}`);
        if (results.length) break;
      }
      if (!results.length) queried = modelNames(v)[0];
      cache[key] = {
        checked: d, queried: `${year} ${make} ${queried}`,
        items: results.map((r) => ({
          id: r.NHTSACampaignNumber, date: ddmmyyyy(r.ReportReceivedDate), component: r.Component,
          summary: firstSentences(r.Summary), remedy: firstSentences(r.Remedy, 220), parkIt: !!r.parkIt,
        })).sort((a, b) => b.date.localeCompare(a.date)),
      };
    } catch (e) {
      log(`recall lookup failed for ${key}: ${e.message}`);
      if (c) c.stale = true; // keep the last good answer, flagged
    }
  });
}

/** Complaint counts by component, for model-year pages only. */
export async function fetchComplaints(keys) {
  const out = {};
  await pool(keys, 3, async (key) => {
    const [year, make, model] = key.split('|');
    try {
      const results = await nhtsa(`https://api.nhtsa.gov/complaints/complaintsByVehicle?make=${encodeURIComponent(make)}&model=${encodeURIComponent(model)}&modelYear=${year}`);
      const by = {};
      for (const r of results) for (const c of String(r.components || 'UNKNOWN').split(',')) {
        const k = c.trim(); if (k) by[k] = (by[k] || 0) + 1;
      }
      out[key] = { checked: today(), total: results.length,
        top: Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 6) };
    } catch (e) { log(`complaints lookup failed for ${key}: ${e.message}`); }
  });
  return out;
}

// ---------------------------------------------------------------------------
// Alerts: an email to a person, if Resend is configured on the build.

export async function alert(subject, lines) {
  const key = process.env.RESEND_API_KEY || process.env.ResendAPIKEY;
  const to = process.env.ALERT_TO || process.env.LEAD_COPY_TO;
  console.error(`[inventory] ALERT: ${subject}\n  ` + lines.join('\n  '));
  // Only production builds email; previews and local builds just log.
  if (!key || !to || process.env.VERCEL_ENV !== 'production') return;
  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST', signal: AbortSignal.timeout(15000),
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.LEAD_FROM || 'Used Cars Simi Valley <leads@usedcarssimivalley.com>',
        to: to.split(',').map((s) => s.trim()), subject: `[usedcarssimivalley.com] ${subject}`,
        text: lines.join('\n') + '\n\nSent by the inventory sync (scripts/fetch-inventory.mjs).',
      }),
    });
  } catch (e) { console.error(`[inventory] alert email failed: ${e.message}`); }
}

export { today, daysBetween };
