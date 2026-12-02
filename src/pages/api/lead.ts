// POST /api/lead: the only lead endpoint. Accepts JSON (the brief's fetch) or a
// plain form post (no-JS fallback, answered with a 303 to the thank-you page).
import type { APIRoute } from 'astro';
import { randomUUID } from 'node:crypto';
import { validateLead } from '../../lib/lead/validate';
import { deliverLead, deliveryConfig, delivered } from '../../lib/lead/deliver';
import { logLead } from '../../lib/lead/log';
import { rateLimited } from '../../lib/lead/ratelimit';

export const prerender = false;

const json = (status: number, body: unknown) => new Response(JSON.stringify(body), {
  status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const env = process.env as Record<string, string | undefined>;
  const ctype = request.headers.get('content-type') || '';
  const isForm = !ctype.includes('application/json');
  let body: Record<string, unknown>;
  try {
    if (Number(request.headers.get('content-length') || 0) > 20000) return json(413, { error: 'Too large.' });
    body = isForm ? Object.fromEntries((await request.formData()).entries()) : await request.json();
  } catch { return json(400, { error: 'Malformed request.' }); }
  if (!body || typeof body !== 'object') return json(400, { error: 'Malformed request.' });

  const thanks = body.lang === 'es' ? '/es/thank-you' : '/thank-you';
  const done = () => (isForm ? new Response(null, { status: 303, headers: { Location: thanks } }) : json(200, { ok: true, next: thanks }));

  const ip = (request.headers.get('x-forwarded-for') || clientAddress || '').split(',')[0].trim();
  if (rateLimited(ip)) return json(429, { error: 'Too many requests. Please call us instead.' });

  const v = validateLead(body);
  if (!v.ok) {
    if (v.bot) return done();
    return json(v.status, { error: v.error, fields: v.fields });
  }
  const lead = { ...v.lead, id: randomUUID() };

  const cfg = deliveryConfig(env);
  if (!cfg) {
    console.error('[lead] RESEND_API_KEY is not set: lead not delivered');
    return json(500, { error: 'Our form is down right now. Please call us.' });
  }
  const result = await deliverLead(lead, cfg);
  try { await logLead(lead, result, env); } catch (e) { console.error('[lead] log write failed:', (e as Error).message); }

  if (!delivered(result)) return json(502, { error: 'We could not send your request. Please try again or call us.' });
  return done();
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
