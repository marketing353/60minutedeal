// Optional 30-day encrypted lead log. OFF unless both env vars are set:
//   LEAD_LOG_KEY           32 random bytes, base64 (openssl rand -base64 32)
//   BLOB_READ_WRITE_TOKEN  from a Vercel Blob store (private access)
// Entries are AES-256-GCM encrypted before they leave the function; the daily
// cron (/api/cron/purge-leads) deletes anything older than 30 days.
import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';
import type { Lead } from './types';
import type { DeliveryResult } from './deliver';

export const LOG_DAYS = 30;

export function logEnabled(env: Record<string, string | undefined>) {
  return !!(env.LEAD_LOG_KEY && env.BLOB_READ_WRITE_TOKEN);
}

function key(env: Record<string, string | undefined>) {
  const k = Buffer.from(env.LEAD_LOG_KEY || '', 'base64');
  if (k.length !== 32) throw new Error('LEAD_LOG_KEY must be 32 bytes, base64');
  return k;
}

export function encrypt(plain: string, k: Buffer) {
  const iv = randomBytes(12);
  const c = createCipheriv('aes-256-gcm', k, iv);
  const body = Buffer.concat([c.update(plain, 'utf8'), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), body]);
}

export function decrypt(blob: Buffer, k: Buffer) {
  const d = createDecipheriv('aes-256-gcm', k, blob.subarray(0, 12));
  d.setAuthTag(blob.subarray(12, 28));
  return Buffer.concat([d.update(blob.subarray(28)), d.final()]).toString('utf8');
}

export async function logLead(l: Lead, result: DeliveryResult, env: Record<string, string | undefined>) {
  if (!logEnabled(env)) return;
  const { put } = await import('@vercel/blob');
  const day = l.submittedAt.toISOString().slice(0, 10);
  const payload = encrypt(JSON.stringify({ lead: l, result }), key(env));
  await put(`leads/${day}/${l.id}.bin`, payload, {
    access: 'private', addRandomSuffix: true, contentType: 'application/octet-stream', token: env.BLOB_READ_WRITE_TOKEN,
  });
}

export async function purgeOldLeads(env: Record<string, string | undefined>, now = new Date()) {
  if (!env.BLOB_READ_WRITE_TOKEN) return 0;
  const { list, del } = await import('@vercel/blob');
  const cutoff = new Date(now.getTime() - LOG_DAYS * 864e5).toISOString().slice(0, 10);
  let cursor: string | undefined; let removed = 0;
  do {
    const page = await list({ prefix: 'leads/', cursor, token: env.BLOB_READ_WRITE_TOKEN });
    const old = page.blobs.filter((b) => (b.pathname.split('/')[1] || '') < cutoff).map((b) => b.url);
    if (old.length) { await del(old, { token: env.BLOB_READ_WRITE_TOKEN }); removed += old.length; }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return removed;
}
