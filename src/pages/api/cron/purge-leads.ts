// Daily: delete encrypted lead-log entries older than 30 days (no-op when the log is off).
import type { APIRoute } from 'astro';
import { cronAuthorized, text } from '../../../lib/cron';
import { purgeOldLeads } from '../../../lib/lead/log';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  if (!cronAuthorized(request)) return text(401, 'unauthorized');
  const n = await purgeOldLeads(process.env as Record<string, string | undefined>);
  return text(200, `purged ${n}`);
};
