// Best-effort per-instance limiter: 5 leads per IP per 10 minutes. Serverless
// instances are short-lived and not shared, so this stops floods from one
// client, not a distributed attack (the honeypot and timing check cover bots).
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

export function rateLimited(ip: string, now = Date.now()) {
  if (!ip) return false;
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW) hits.delete(k);
  return recent.length > LIMIT;
}
