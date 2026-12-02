// Daily, an hour after the rebuild: tell IndexNow (Bing, Yandex, Seznam, Naver)
// which URLs changed in the latest live build. The build writes the list to
// /indexnow.json; the key file is /<key>.txt in /public.
import type { APIRoute } from 'astro';
import { cronAuthorized, text } from '../../../lib/cron';
import { SITE } from '../../../config/site';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  if (!cronAuthorized(request)) return text(401, 'unauthorized');
  const r = await fetch(`${SITE.url}/indexnow.json`, { headers: { 'Cache-Control': 'no-cache' } });
  if (!r.ok) return text(502, `could not read indexnow.json: ${r.status}`);
  const { key, urls } = (await r.json()) as { key: string; urls: string[] };
  if (!urls?.length) return text(200, 'nothing changed');
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: SITE.domain, key, keyLocation: `${SITE.url}/${key}.txt`, urlList: urls.slice(0, 10000) }),
  });
  return text(res.ok ? 200 : 502, `indexnow: ${res.status}, ${urls.length} urls`);
};
