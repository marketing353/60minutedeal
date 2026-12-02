// Sends a validated lead: ADF/XML to the dealer CRM, a readable copy to the
// owner. Retries each send once; if the CRM copy still fails, the owner gets an
// alert carrying the ADF so the lead can be entered by hand.
import type { Lead } from './types';
import { buildAdf, commentLines, esc, isoPacific } from './adf';
import { DEALER } from '../../config/site';

export interface DeliveryConfig {
  apiKey: string;
  from: string;
  crmTo: string | null;     // null = dealer not authorised / not configured: owner only
  copyTo: string;
}

export function deliveryConfig(env: Record<string, string | undefined>): DeliveryConfig | null {
  const apiKey = env.RESEND_API_KEY || env.ResendAPIKEY || '';
  if (!apiKey) return null;
  return {
    apiKey,
    from: env.LEAD_FROM || 'Used Cars Simi Valley <leads@usedcarssimivalley.com>',
    // The dealer's CRM lead address (ADF). Only used while DEALER.authorized.
    crmTo: DEALER.authorized ? (env.LEAD_CRM_TO || 'Sales@cjdrofsimivalley.edealerhub.com') : null,
    copyTo: env.LEAD_COPY_TO || 'marketing@ridegroup.com',
  };
}

type Sender = (payload: Record<string, unknown>, idempotencyKey: string) => Promise<unknown>;

export function resendSender(apiKey: string, fetchImpl: typeof fetch = fetch): Sender {
  return async (payload, key) => {
    const r = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', 'Idempotency-Key': key },
      body: JSON.stringify(payload),
    });
    if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 300)}`);
    return r.json().catch(() => ({}));
  };
}

async function withRetry<T>(fn: () => Promise<T>, attempts = 2, waitMs = 700): Promise<T> {
  let err: unknown;
  for (let i = 0; i < attempts; i++) {
    try { return await fn(); } catch (e) { err = e; if (i < attempts - 1) await new Promise((r) => setTimeout(r, waitMs * (i + 1))); }
  }
  throw err;
}

const ROWS = (l: Lead): [string, string][] => ([
  ['Request', l.type === 'trade' ? 'Value my trade' : '60-second car brief'],
  ['Name', l.name], ['Phone', l.phone], ['Email', l.email],
  ['Preferred contact', l.contactPref], ['Language', l.language], ['Timing', l.timing],
  ['Vehicle', l.vehicleTitle ? `${l.vehicleTitle}${l.stock ? ` (stock ${l.stock})` : ''}${l.vehiclePrice ? ` at ${l.vehiclePrice}` : ''}` : ''],
  ['VIN', l.vin], ['Looking for', l.interest], ['Body type', l.body], ['New or used', l.condition],
  ['Budget', l.budget ? `${l.budget} (${l.budgetMode === 'total' ? 'total price' : 'per month'})` : ''],
  ['Down payment', l.down],
  ['Trade-in', l.hasTrade ? [l.tradeYear, l.tradeMake, l.tradeModel].filter(Boolean).join(' ') + (l.tradeMiles ? `, ${Number(l.tradeMiles).toLocaleString('en-US')} mi` : '') + (l.tradeCondition ? `, ${l.tradeCondition}` : '') : 'No'],
  ['Comments', l.comments],
  ['Landing page', l.page], ['Source', l.source], ['Lead ID', l.id], ['Submitted', isoPacific(l.submittedAt)],
] as [string, string][]).filter(([, v]) => v);

export function readableEmail(l: Lead, crmTo: string | null) {
  const rows = ROWS(l);
  const html = `<div style="font-family:-apple-system,Segoe UI,sans-serif;max-width:620px;color:#172331">
<h2 style="margin:0 0 6px;color:#0F2A44">New lead: ${esc(l.name)}${l.lang === 'es' ? ' [Español]' : ''}</h2>
<p style="margin:0 0 16px;color:#4d5b6a;font-size:14px">${esc(l.type === 'trade' ? 'Value my trade' : '60-second car brief')} &middot; ${esc(isoPacific(l.submittedAt))}</p>
<table style="border-collapse:collapse;font-size:14px;width:100%">${rows.map(([k, v]) =>
  `<tr><td style="padding:6px 14px 6px 0;color:#4d5b6a;white-space:nowrap;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;font-weight:600">${esc(v)}</td></tr>`).join('')}</table>
<p style="margin:16px 0 0;color:#6b7785;font-size:12px">${crmTo ? `ADF/XML sent to ${esc(crmTo)}.` : 'Dealer CRM delivery is OFF: this is the only copy. The ADF/XML is attached.'}</p></div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  return { html, text };
}

export interface DeliveryResult { crm: 'sent' | 'failed' | 'off'; copy: 'sent' | 'failed'; alert?: 'sent' | 'failed' }

export async function deliverLead(l: Lead, cfg: DeliveryConfig, send: Sender = resendSender(cfg.apiKey)): Promise<DeliveryResult> {
  const adf = buildAdf(l);
  const adfAttachment = { filename: 'adf.xml', content: Buffer.from(adf, 'utf8').toString('base64') };
  const vehicleBit = l.vehicleTitle || l.interest || l.body || (l.type === 'trade' ? 'trade-in' : 'vehicle request');
  const es = l.lang === 'es' || l.language === 'Español';

  // CRM parsers read the plain-text body; no HTML part on purpose.
  const crmMail = cfg.crmTo ? {
    from: cfg.from, to: [cfg.crmTo], reply_to: l.email,
    subject: `ADF Lead${es ? ' [ES]' : ''} - ${l.name} - ${vehicleBit}`,
    text: adf, attachments: [adfAttachment],
  } : null;
  const { html, text } = readableEmail(l, cfg.crmTo);
  const copyMail = {
    from: cfg.from, to: [cfg.copyTo], reply_to: l.email,
    subject: `Lead${es ? ' [Spanish]' : ''}: ${l.name} - ${vehicleBit}`,
    html, text, ...(cfg.crmTo ? {} : { attachments: [adfAttachment] }),
  };

  const [crm, copy] = await Promise.allSettled([
    crmMail ? withRetry(() => send(crmMail, `${l.id}-crm`)) : Promise.resolve('off'),
    withRetry(() => send(copyMail, `${l.id}-copy`)),
  ]);
  const result: DeliveryResult = {
    crm: !crmMail ? 'off' : crm.status === 'fulfilled' ? 'sent' : 'failed',
    copy: copy.status === 'fulfilled' ? 'sent' : 'failed',
  };
  if (result.crm === 'failed') {
    console.error('[lead] CRM delivery failed after retry:', (crm as PromiseRejectedResult).reason?.message);
    try {
      await withRetry(() => send({
        from: cfg.from, to: [cfg.copyTo],
        subject: `ACTION NEEDED: lead did not reach the CRM - ${l.name}`,
        text: `The ADF email to ${cfg.crmTo} failed twice. Enter this lead by hand or forward the attached adf.xml.\n\n${commentLines(l).join('\n')}\n\nError: ${String((crm as PromiseRejectedResult).reason?.message || '')}`,
        attachments: [adfAttachment],
      }, `${l.id}-alert`));
      result.alert = 'sent';
    } catch (e) { result.alert = 'failed'; console.error('[lead] alert email failed too:', (e as Error).message); }
  }
  if (result.copy === 'failed') console.error('[lead] owner copy failed after retry:', (copy as PromiseRejectedResult).reason?.message);
  return result;
}

/** The lead reached at least one person. */
export const delivered = (r: DeliveryResult) => r.crm === 'sent' || r.copy === 'sent' || r.alert === 'sent';
