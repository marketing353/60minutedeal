// Daily: trigger a production rebuild so stock and prices match the dealer's
// site. The build re-reads the inventory; a failed read fails the build and the
// last good deploy stays live. Needs VERCEL_DEPLOY_HOOK_URL (Project > Settings > Git > Deploy Hooks).
import type { APIRoute } from 'astro';
import { cronAuthorized, text } from '../../../lib/cron';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  if (!cronAuthorized(request)) return text(401, 'unauthorized');
  const hook = process.env.VERCEL_DEPLOY_HOOK_URL;
  if (!hook) return text(500, 'VERCEL_DEPLOY_HOOK_URL is not set');
  const r = await fetch(hook, { method: 'POST' });
  return text(r.ok ? 200 : 502, `deploy hook: ${r.status}`);
};
