// Build-time access to the inventory written by scripts/fetch-inventory.mjs.
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { MODELS, BUDGETS, HISTORY_WINDOW_DAYS, MAKES, BODIES, INDEX_FLOOR, modelFor, makeFor } from '../data/catalog.mjs';

export interface Vehicle {
  vin: string; stock: string; year: number; make: string; model: string; trim: string;
  name: string; body: string; bodyStyle: string; drivetrain: string; transmission: string;
  engine: string; fuel: string; extColor: string; intColor: string;
  mpgCity: number | null; mpgHwy: number | null; miles: number; price: number; cpo: boolean;
  inStock: boolean; inTransit: boolean; inventoryDate: string; vdpUrl: string; photos: string[];
  disclaimer: string;
  priceDisclaimer?: string;
  // Added by the sync (scripts/fetch-inventory.mjs + scripts/lib/enrich.mjs)
  slug: string;
  images: { w480: string; w960: string }[];
  decoded: Record<string, string> | null;
  recallKey: string;
  highlights?: string[];
  carfax?: { url: string; oneOwner: boolean; clean: boolean };
  priceLib?: Record<string, number>;
  firstSeen?: string;
  changed?: string;
  prices?: [string, number][];
}

/** A car that has left the feed: its page stays up (Sold) for 30 days. */
export interface OffSaleVehicle {
  vin: string; stock: string; year: number; make: string; model: string; trim: string; body: string; bodyStyle: string;
  fuel: string; drivetrain: string; engine: string; transmission: string; extColor: string; intColor: string;
  miles: number; price: number; cpo: boolean;
  slug: string; status: 'unconfirmed' | 'sold'; goneOn: string; prices: [string, number][];
  decoded?: Record<string, string> | null; recallKey: string;
}

export interface RecallSet {
  checked: string; queried: string; stale?: boolean;
  items: { id: string; date: string; component: string; summary: string; remedy: string; parkIt: boolean }[];
}

export interface Inventory {
  fetchedAt: string; source: string; disclaimer: string; priceDisclaimer: string; vehicles: Vehicle[];
  recalls: Record<string, RecallSet>;
  complaints: Record<string, { checked: string; total: number; top: [string, number][] }>;
  offSale: OffSaleVehicle[];
  expired: { slug: string }[];
  parityWithheld?: string[];
}

const ROOT = process.cwd();
let cache: Inventory | null = null;

export function inventory(): Inventory {
  if (cache) return cache;
  const p = path.join(ROOT, '.cache', 'inventory.json');
  if (!existsSync(p)) throw new Error('No inventory: run `npm run inventory` (the build does this first).');
  cache = JSON.parse(readFileSync(p, 'utf8')) as Inventory;
  return cache;
}

export const vehicles = () => inventory().vehicles;

interface History { updated: string; models: Record<string, string>; budgets: Record<string, string> }
export function history(): History {
  const p = path.join(ROOT, 'public', 'stock-history.json');
  if (!existsSync(p)) return { updated: '', models: {}, budgets: {} };
  return JSON.parse(readFileSync(p, 'utf8'));
}

const daysAgo = (d: string) => (Date.now() - new Date(d + 'T12:00:00Z').getTime()) / 864e5;

export type ModelDef = (typeof MODELS)[number];

export function stockFor(m: ModelDef) { return vehicles().filter(m.match); }

/** Models that get a page: stock now, or stock within the last 30 days. */
export function liveModels() {
  const h = history();
  return MODELS.filter((m) => {
    if (stockFor(m).length) return true;
    const seen = h.models[m.slug];
    return !!seen && daysAgo(seen) <= HISTORY_WINDOW_DAYS;
  });
}

export function stockUnder(amount: number) { return vehicles().filter((v) => v.price <= amount); }

export function liveBudgets() {
  const h = history();
  return BUDGETS.filter((b) => {
    if (stockUnder(b).length) return true;
    const seen = h.budgets[String(b)];
    return !!seen && daysAgo(seen) <= HISTORY_WINDOW_DAYS;
  });
}

export const cpoStock = () => vehicles().filter((v) => v.cpo);

export function priceRange(list: Vehicle[]) {
  if (!list.length) return null;
  const ps = list.map((v) => v.price);
  return { min: Math.min(...ps), max: Math.max(...ps) };
}

export function photo(v: Vehicle, width: 480 | 960 = 480) {
  const im = v.images?.[0];
  if (im) return width === 960 ? im.w960 : im.w480;
  return v.photos[0] ? `${v.photos[0]}?width=${width}` : null;
}

export const vdpPath = (v: { slug: string }) => `/cars/${v.slug}`;
export const recallsFor = (v: { recallKey: string }) => inventory().recalls?.[v.recallKey] || null;

/** Indexing floors (brief §4): under the floor a page is kept but noindex. */
export const isIndexable = (n: number, kind: keyof typeof INDEX_FLOOR) => n >= INDEX_FLOOR[kind];

export const stockForMake = (slug: string) => {
  const m = MAKES.find((x) => x.slug === slug)!;
  return vehicles().filter(m.match);
};
export const stockForBody = (slug: string) => {
  const b = BODIES.find((x) => x.slug === slug)!;
  return vehicles().filter(b.match);
};
export { MAKES, BODIES, modelFor, makeFor };

/** Up to n similar cars: same model, then same body type nearest in price. */
export function similar(v: { vin: string; price: number; body: string; bodyStyle: string; make: string; model: string; fuel: string }, n = 6) {
  const others = vehicles().filter((x) => x.vin !== v.vin);
  const m = modelFor(v);
  const same = m ? others.filter(m.match) : [];
  const body = others.filter((x) => !same.includes(x) && x.body === v.body)
    .sort((a, b) => Math.abs(a.price - v.price) - Math.abs(b.price - v.price));
  const rest = others.filter((x) => !same.includes(x) && !body.includes(x))
    .sort((a, b) => Math.abs(a.price - v.price) - Math.abs(b.price - v.price));
  return [...same, ...body, ...rest].slice(0, n);
}

export const fmtDate = (d: string) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' });
export const fetchedAtLocal = () => new Date(inventory().fetchedAt).toLocaleString('en-US', {
  timeZone: 'America/Los_Angeles', month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });

export const title = (v: Vehicle) => `${v.year} ${v.make} ${v.model}${v.trim ? ' ' + v.trim : ''}`;

export function vdpLink(v: Vehicle, campaign: string) {
  return withUtm(v.vdpUrl, campaign);
}

/** Any link to the dealer site carries the referral UTMs. */
export function withUtm(url: string, campaign: string) {
  const u = new URL(url);
  u.searchParams.set('utm_source', 'usedcarssimivalley');
  u.searchParams.set('utm_medium', 'referral');
  u.searchParams.set('utm_campaign', campaign || 'home');
  return u.toString();
}

export const asOf = () => new Date(inventory().fetchedAt).toLocaleDateString('en-US', {
  timeZone: 'America/Los_Angeles', month: 'long', day: 'numeric', year: 'numeric' });
