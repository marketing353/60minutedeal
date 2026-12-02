// Build-time access to the inventory written by scripts/fetch-inventory.mjs.
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { MODELS, BUDGETS, HISTORY_WINDOW_DAYS } from '../data/catalog.mjs';

export interface Vehicle {
  vin: string; stock: string; year: number; make: string; model: string; trim: string;
  name: string; body: string; bodyStyle: string; drivetrain: string; transmission: string;
  engine: string; fuel: string; extColor: string; intColor: string;
  mpgCity: number | null; mpgHwy: number | null; miles: number; price: number; cpo: boolean;
  inStock: boolean; inTransit: boolean; inventoryDate: string; vdpUrl: string; photos: string[];
  disclaimer: string;
  priceDisclaimer?: string;
}

export interface Inventory { fetchedAt: string; source: string; disclaimer: string; priceDisclaimer: string; vehicles: Vehicle[] }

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

export function photo(v: Vehicle, width = 480) {
  return v.photos[0] ? `${v.photos[0]}?width=${width}` : null;
}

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
