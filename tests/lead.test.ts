import { describe, it, expect } from 'vitest';
import { validateLead } from '../src/lib/lead/validate';
import { buildAdf, isoPacific, splitVehicle } from '../src/lib/lead/adf';
import { deliverLead, delivered, type DeliveryConfig } from '../src/lib/lead/deliver';
import { encrypt, decrypt } from '../src/lib/lead/log';
import { rateLimited } from '../src/lib/lead/ratelimit';
import { randomBytes } from 'node:crypto';

// Fake test data only.
const base = {
  type: 'brief', lang: 'en', body: 'SUV', condition: 'Used', interest: '',
  vin: '1C4HJXEN5PW000000', stock: 'P0000', vehicleTitle: '2023 Jeep Wrangler Sahara 4xe', vehiclePrice: '$23,667',
  budgetMode: 'monthly', budget: '$400–$500', down: '$2,500–$5,000',
  hasTrade: 'yes', tradeYear: '2016', tradeMake: 'Honda', tradeModel: 'Civic LX', tradeMiles: '98,500', tradeCondition: 'Good',
  timing: 'This week', name: 'Test Buyer', phone: '(805) 555-0100', email: 'test.buyer@example.com',
  contactPref: 'text', language: 'English', consent: true, page: '/used/jeep-wrangler?utm_source=x', source: 'google', elapsed: 40000,
};
const at = new Date('2026-12-02T18:30:00Z');

describe('validateLead', () => {
  it('accepts a complete brief and normalises fields', () => {
    const v = validateLead(base, at);
    expect(v.ok).toBe(true);
    if (!v.ok) return;
    expect(v.lead.phone).toBe('805-555-0100');
    expect(v.lead.tradeMiles).toBe('98500');
    expect(v.lead.page).toBe('/used/jeep-wrangler');
    expect(v.lead.consentText).toMatch(/Consent isn't a condition of purchase/);
  });
  it('requires consent', () => {
    const v = validateLead({ ...base, consent: false }, at);
    expect(v.ok).toBe(false);
    if (!v.ok) expect(v.fields).toEqual(['consent']);
  });
  it('rejects a bad phone and email', () => {
    const v = validateLead({ ...base, phone: '12345', email: 'nope' }, at);
    expect(v.ok).toBe(false);
    if (!v.ok) expect(v.fields).toEqual(['phone', 'email']);
  });
  it('treats the honeypot and instant submits as bots', () => {
    expect(validateLead({ ...base, website: 'spam.example' }, at)).toMatchObject({ ok: false, bot: true });
    expect(validateLead({ ...base, elapsed: 400 }, at)).toMatchObject({ ok: false, bot: true });
  });
  it('requires trade details on a trade request', () => {
    const v = validateLead({ ...base, type: 'trade', tradeModel: '' }, at);
    expect(v.ok).toBe(false);
  });
});

describe('ADF/XML', () => {
  const v = validateLead(base, at);
  if (!v.ok) throw new Error('fixture invalid');
  const lead = { ...v.lead, id: '00000000-0000-4000-8000-000000000000' };
  const xml = buildAdf(lead);
  it('has the ADF envelope, vehicle of interest, trade-in and provider', () => {
    expect(xml).toMatch(/^<\?xml version="1.0" encoding="UTF-8"\?>\n<\?adf version="1.0"\?>/);
    expect(xml).toContain('<vehicle interest="buy" status="used">');
    expect(xml).toContain('<vin>1C4HJXEN5PW000000</vin>');
    expect(xml).toContain('<stock>P0000</stock>');
    expect(xml).toContain('<vehicle interest="trade-in" status="used">');
    expect(xml).toContain('<odometer status="unknown" units="mi">98500</odometer>');
    expect(xml).toContain('<condition>good</condition>');
    expect(xml).toContain('<name part="full">usedcarssimivalley.com</name>');
    expect(xml).toContain('<requestdate>2026-12-02T10:30:00-08:00</requestdate>');
  });
  it('escapes customer input', () => {
    const x = buildAdf({ ...lead, comments: '<script>&"' });
    expect(x).not.toContain('<script>');
    expect(x).toContain('&lt;script&gt;&amp;&quot;');
  });
  it('never carries attribution (landing page / source) into the CRM lead', () => {
    expect(xml).not.toContain('/used/jeep-wrangler');
    expect(xml).not.toContain('google');
  });
  it('splits a vehicle title', () => {
    expect(splitVehicle('2022 Ram 1500 Big Horn')).toEqual({ year: '2022', make: 'Ram', model: '1500 Big Horn' });
  });
  it('uses the Pacific offset in summer too', () => {
    expect(isoPacific(new Date('2026-07-01T19:00:00Z'))).toBe('2026-07-01T12:00:00-07:00');
  });
});

describe('deliverLead', () => {
  const v = validateLead(base, at);
  if (!v.ok) throw new Error('fixture invalid');
  const lead = { ...v.lead, id: 'test-id' };
  const cfg: DeliveryConfig = { apiKey: 'x', from: 'f@example.com', crmTo: 'crm@example.com', copyTo: 'owner@example.com' };

  it('sends ADF (text body, no html) to the CRM and a readable copy to the owner', async () => {
    const sent: Record<string, unknown>[] = [];
    const r = await deliverLead(lead, cfg, async (p) => { sent.push(p); return {}; });
    expect(r).toEqual({ crm: 'sent', copy: 'sent' });
    const crm = sent.find((p) => (p.to as string[])[0] === 'crm@example.com')!;
    expect(crm.html).toBeUndefined();
    expect(String(crm.text)).toContain('<adf>');
    const copy = sent.find((p) => (p.to as string[])[0] === 'owner@example.com')!;
    expect(String(copy.html)).toContain('Test Buyer');
  });
  it('retries once, then alerts the owner with the ADF when the CRM send fails', async () => {
    const calls: string[] = [];
    const r = await deliverLead(lead, cfg, async (p, key) => {
      calls.push(key);
      if ((p.to as string[])[0] === 'crm@example.com') throw new Error('boom');
      return {};
    });
    expect(calls.filter((k) => k.endsWith('-crm'))).toHaveLength(2);
    expect(r).toMatchObject({ crm: 'failed', copy: 'sent', alert: 'sent' });
    expect(delivered(r)).toBe(true);
  });
  it('sends to the owner only (with ADF attached) when CRM delivery is off', async () => {
    const sent: Record<string, unknown>[] = [];
    const r = await deliverLead(lead, { ...cfg, crmTo: null }, async (p) => { sent.push(p); return {}; });
    expect(r).toEqual({ crm: 'off', copy: 'sent' });
    expect(sent).toHaveLength(1);
    expect(sent[0].attachments).toBeDefined();
  });
  it('reports failure when nothing got through', async () => {
    const r = await deliverLead(lead, cfg, async () => { throw new Error('down'); });
    expect(delivered(r)).toBe(false);
  });
});

describe('encrypted log + rate limit', () => {
  it('round-trips AES-256-GCM', () => {
    const k = randomBytes(32);
    expect(decrypt(encrypt('hello', k), k)).toBe('hello');
  });
  it('limits 5 per IP per 10 minutes', () => {
    const t = Date.now();
    for (let i = 0; i < 5; i++) expect(rateLimited('203.0.113.9', t + i)).toBe(false);
    expect(rateLimited('203.0.113.9', t + 6)).toBe(true);
    expect(rateLimited('203.0.113.9', t + 11 * 60 * 1000)).toBe(false);
  });
});
