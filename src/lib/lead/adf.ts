// ADF/XML 1.0: the standard lead format dealer CRMs ingest by email.
import type { Lead } from './types';
import { DEALER, SITE } from '../../config/site';

export const esc = (v: unknown) => String(v ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

/** ISO 8601 with the real Pacific offset; CRMs handle that better than Z. */
export function isoPacific(date: Date) {
  const parts: Record<string, string> = {};
  const dtf = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  for (const p of dtf.formatToParts(date)) parts[p.type] = p.value;
  const asUTC = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second);
  const mins = Math.round((asUTC - Math.floor(date.getTime() / 1000) * 1000) / 60000);
  const sign = mins >= 0 ? '+' : '-';
  const abs = Math.abs(mins);
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}${sign}${String(Math.floor(abs / 60)).padStart(2, '0')}:${String(abs % 60).padStart(2, '0')}`;
}

export function splitName(n: string) {
  const t = n.trim().split(/\s+/).filter(Boolean);
  return { first: t[0] || '', last: t.slice(1).join(' ') };
}

/** "2023 Jeep Wrangler Sahara 4xe" -> year / make / model+trim (best effort). */
export function splitVehicle(title: string) {
  const t = title.trim().split(/\s+/).filter(Boolean);
  const year = /^(19|20)\d{2}$/.test(t[0] || '') ? t.shift()! : '';
  const make = t.shift() || '';
  return { year, make, model: t.join(' ') };
}

const TRADE_CONDITION: Record<string, string> = {
  excellent: 'excellent', good: 'good', fair: 'fair', poor: 'poor',
  excelente: 'excellent', bueno: 'good', regular: 'fair', malo: 'poor',
};

export function commentLines(l: Lead) {
  const c: string[] = [];
  if (l.lang === 'es' || l.language === 'Español') c.push('IDIOMA / LANGUAGE: Spanish - please contact in Spanish');
  c.push(`Preferred contact: ${l.contactPref}`);
  if (l.timing) c.push(`Timing: ${l.timing}`);
  if (l.type === 'trade') c.push('Request: trade-in appraisal (customer asked the dealer to appraise and reply; no value was quoted on the site)');
  if (l.body) c.push(`Body type: ${l.body}`);
  if (l.condition) c.push(`New or used: ${l.condition}`);
  if (l.interest && l.interest !== l.vehicleTitle) c.push(`Looking for: ${l.interest}`);
  if (l.vehicleTitle) c.push(`Asked for a price on: ${l.vehicleTitle}${l.stock ? ` (stock ${l.stock})` : ''}${l.vehiclePrice ? `, listed at ${l.vehiclePrice}` : ''}`);
  if (l.budget) c.push(`Budget (${l.budgetMode === 'total' ? 'total price' : 'monthly payment'}): ${l.budget}`);
  if (l.down) c.push(`Down payment: ${l.down}`);
  if (l.hasTrade && l.type !== 'trade') c.push('Has a trade-in (see trade-in vehicle)');
  if (l.comments) c.push(`Customer comments: ${l.comments}`);
  c.push(`Consent to contact (call/text/email incl. automated): yes, at ${isoPacific(l.submittedAt)}`);
  return c;
}

export function buildAdf(l: Lead) {
  const n = splitName(l.name);
  const fromTitle = l.vehicleTitle ? splitVehicle(l.vehicleTitle) : null;
  const status = /^new|^nuevo/i.test(l.condition) ? 'new' : 'used';
  const pref = (k: string) => (l.contactPref === k ? ' preferredcontact="1"' : '');
  const X: string[] = [];
  X.push('<?xml version="1.0" encoding="UTF-8"?>');
  X.push('<?adf version="1.0"?>');
  X.push('<adf>');
  X.push('  <prospect status="new">');
  X.push(`    <id sequence="1" source="${esc(SITE.provider)}">${esc(l.id)}</id>`);
  X.push(`    <requestdate>${isoPacific(l.submittedAt)}</requestdate>`);
  if (l.type !== 'trade' || l.vehicleTitle || l.interest) {
    X.push(`    <vehicle interest="buy" status="${status}">`);
    if (fromTitle) {
      if (fromTitle.year) X.push(`      <year>${esc(fromTitle.year)}</year>`);
      X.push(`      <make>${esc(fromTitle.make)}</make>`);
      X.push(`      <model>${esc(fromTitle.model)}</model>`);
      if (l.vin) X.push(`      <vin>${esc(l.vin)}</vin>`);
      if (l.stock) X.push(`      <stock>${esc(l.stock)}</stock>`);
      if (l.vehiclePrice) X.push(`      <price type="asking" currency="USD">${esc(l.vehiclePrice.replace(/[^0-9.]/g, ''))}</price>`);
    } else {
      const v = splitVehicle(l.interest || '');
      if (v.year) X.push(`      <year>${esc(v.year)}</year>`);
      if (v.make) X.push(`      <make>${esc(v.make)}</make>`);
      X.push(`      <model>${esc(v.model || l.interest || l.body || 'Not sure yet')}</model>`);
      if (l.body) X.push(`      <bodystyle>${esc(l.body)}</bodystyle>`);
    }
    X.push('    </vehicle>');
  }
  if (l.hasTrade && (l.tradeMake || l.tradeModel)) {
    X.push('    <vehicle interest="trade-in" status="used">');
    if (l.tradeYear) X.push(`      <year>${esc(l.tradeYear)}</year>`);
    X.push(`      <make>${esc(l.tradeMake)}</make>`);
    X.push(`      <model>${esc(l.tradeModel)}</model>`);
    if (l.tradeMiles) X.push(`      <odometer status="unknown" units="mi">${esc(l.tradeMiles)}</odometer>`);
    const cond = TRADE_CONDITION[l.tradeCondition.toLowerCase()];
    if (cond) X.push(`      <condition>${cond}</condition>`);
    X.push('    </vehicle>');
  }
  X.push('    <customer>');
  X.push('      <contact primarycontact="1">');
  X.push(`        <name part="first">${esc(n.first)}</name>`);
  if (n.last) X.push(`        <name part="last">${esc(n.last)}</name>`);
  X.push(`        <email${pref('email')}>${esc(l.email)}</email>`);
  X.push(`        <phone type="cellphone" time="nopreference"${l.contactPref === 'email' ? '' : ' preferredcontact="1"'}>${esc(l.phone)}</phone>`);
  X.push('      </contact>');
  if (l.timing) X.push(`      <timeframe><description>${esc(l.timing)}</description></timeframe>`);
  X.push(`      <comments>${esc(commentLines(l).join('\n'))}</comments>`);
  X.push('    </customer>');
  X.push('    <vendor>');
  X.push(`      <vendorname>${esc(DEALER.name)}</vendorname>`);
  X.push('    </vendor>');
  X.push('    <provider>');
  X.push(`      <name part="full">${esc(SITE.provider)}</name>`);
  X.push(`      <service>${l.type === 'trade' ? 'Value my trade' : '60-second car brief'}</service>`);
  X.push(`      <url>${esc(SITE.url)}</url>`);
  X.push('    </provider>');
  X.push('  </prospect>');
  X.push('</adf>');
  return X.join('\n');
}
