import type { Lead } from './types';
import { CONSENT } from '../../config/site';

const MAX = 300;
const s = (v: unknown, max = MAX) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
const pick = <T extends string>(v: unknown, allowed: readonly T[], dflt: T): T =>
  (allowed as readonly string[]).includes(String(v)) ? (v as T) : dflt;

export const digits = (p: string) => p.replace(/\D/g, '');

export function normalisePhone(p: string) {
  let d = digits(p);
  if (d.length === 11 && d.startsWith('1')) d = d.slice(1);
  return d.length === 10 ? `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}` : '';
}

export type ValidationResult =
  | { ok: true; lead: Lead }
  | { ok: false; status: number; error: string; fields?: string[]; bot?: boolean };

/** Turns an untrusted body (JSON or form fields) into a Lead, or says why not. */
export function validateLead(body: Record<string, unknown>, now = new Date()): ValidationResult {
  // Honeypot: humans never see this field. Pretend success so bots move on.
  if (s(body.website) || s(body.company)) return { ok: false, status: 200, error: 'bot', bot: true };
  // Too fast to be a person filling four steps (ms since the form rendered).
  const elapsed = Number(body.elapsed);
  if (Number.isFinite(elapsed) && elapsed > 0 && elapsed < 2500) return { ok: false, status: 200, error: 'bot', bot: true };

  const lang = pick(body.lang, ['en', 'es'] as const, 'en');
  const type = pick(body.type, ['brief', 'trade'] as const, 'brief');
  const consent = body.consent === true || body.consent === 'true' || body.consent === 'on' || body.consent === 'yes';

  const lead: Lead = {
    id: '',
    type, lang,
    body: s(body.body, 40), condition: s(body.condition, 20), interest: s(body.interest, 120),
    vin: s(body.vin, 17).toUpperCase().replace(/[^A-HJ-NPR-Z0-9]/g, ''), stock: s(body.stock, 20),
    vehicleTitle: s(body.vehicleTitle, 120), vehiclePrice: s(body.vehiclePrice, 20),
    budgetMode: pick(body.budgetMode, ['monthly', 'total'] as const, 'monthly'),
    budget: s(body.budget, 40), down: s(body.down, 40),
    hasTrade: body.hasTrade === true || body.hasTrade === 'yes' || body.hasTrade === 'true' || type === 'trade',
    tradeYear: s(body.tradeYear, 4).replace(/\D/g, ''), tradeMake: s(body.tradeMake, 40), tradeModel: s(body.tradeModel, 60),
    tradeMiles: s(body.tradeMiles, 9).replace(/\D/g, ''), tradeCondition: s(body.tradeCondition, 20),
    timing: s(body.timing, 30),
    name: s(body.name, 80), phone: normalisePhone(s(body.phone, 30)), email: s(body.email, 120).toLowerCase(),
    contactPref: pick(body.contactPref, ['call', 'text', 'email'] as const, 'call'),
    language: lang === 'es' && !body.language ? 'Español' : pick(body.language, ['English', 'Español'] as const, 'English'),
    comments: s(body.comments, 1000),
    consent, consentText: CONSENT[lang],
    page: s(body.page, 120).replace(/[?#].*$/, ''), source: pick(body.source, ['google', 'bing', 'direct', 'other'] as const, 'other'),
    submittedAt: now,
  };

  const missing: string[] = [];
  if (lead.name.length < 2) missing.push('name');
  if (!lead.phone) missing.push('phone');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) missing.push('email');
  if (type === 'trade' && (!lead.tradeYear || !lead.tradeMake || !lead.tradeModel || !lead.tradeMiles)) missing.push('trade');
  if (missing.length) {
    return { ok: false, status: 400, fields: missing,
      error: lang === 'es' ? 'Revise los campos marcados.' : 'Please check the highlighted fields.' };
  }
  if (!consent) {
    return { ok: false, status: 400, fields: ['consent'],
      error: lang === 'es' ? 'Marque la casilla de consentimiento para enviar.' : 'Please tick the consent box to submit.' };
  }
  return { ok: true, lead };
}
