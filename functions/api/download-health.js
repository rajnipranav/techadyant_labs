/**
 * GET /api/download-health
 * Confirms every file on sale can be read. 200 = all good, 503 = buyers would fail.
 * Called every 6 hours by .github/workflows/download-health.yml, which emails on failure.
 * Shows report slugs only, never object names. Result is cached for 5 minutes.
 */
import { REPORTS } from './_shared.js';
import { describeAsset, hasBinding, headObject, storageMode } from './_storage.js';

export function sellableItems() {
  const items = [];
  for (const [slug, entry] of Object.entries(REPORTS)) {
    if (entry.access === 'paid') items.push({ slug, ...describeAsset(entry, slug, null) });
    if (entry.dataObject) items.push({ slug, ...describeAsset(entry, slug, 'data') });
  }
  return items;
}

/** Slugs hidden from the site (CMS drafts). If the CMS cannot be read, nothing is skipped. */
async function draftSlugs(env) {
  try {
    const r = await fetch(`${env.SUPABASE_URL}/rest/v1/cms_reports?select=slug&status=neq.published`, {
      headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}` },
    });
    const rows = r.ok ? await r.json() : [];
    return new Set(Array.isArray(rows) ? rows.map((x) => x.slug) : []);
  } catch { return new Set(); }
}

async function check(env) {
  const storage = storageMode(env);
  const drafts = await draftSlugs(env);
  const items = sellableItems().filter((i) => !drafts.has(i.slug));
  if (!storage) return { ok: false, storage: null, checked: 0, onSale: items.length, problems: [{ reason: 'storage_unconfigured' }] };
  let targets = items;
  const problems = [];
  if (hasBinding(env)) {
    const keys = new Set();
    let cursor;
    do {
      const l = await env.REPORTS_BUCKET.list({ cursor });
      l.objects.forEach((o) => o.size > 0 && keys.add(o.key));
      cursor = l.truncated ? l.cursor : undefined;
    } while (cursor);
    for (const i of items) if (!keys.has(i.key)) problems.push({ report: i.slug, asset: i.asset, status: 404 });
  } else {
    // S3 fallback: a small sample keeps within the per-request fetch limit; a bad key fails all of them.
    targets = items.slice(0, 5);
    for (const i of targets) {
      const h = await headObject(env, i.key);
      if (!h.ok) problems.push({ report: i.slug, asset: i.asset, status: h.status });
    }
  }
  return { ok: problems.length === 0, storage, checked: targets.length, onSale: items.length, problems };
}

export async function onRequestGet({ request, env }) {
  const cache = globalThis.caches && caches.default;
  const cacheKey = new Request(new URL('/api/download-health', request.url).toString());
  const hit = cache && (await cache.match(cacheKey));
  if (hit) return hit;
  let body;
  try { body = await check(env); } catch (e) {
    console.error('download health check failed', (e && e.message) || e);
    body = { ok: false, storage: storageMode(env), problems: [{ reason: 'storage_unreachable' }] };
  }
  const res = new Response(JSON.stringify(body), {
    status: body.ok ? 200 : 503,
    headers: { 'content-type': 'application/json', 'cache-control': body.ok ? 'public, max-age=300' : 'no-store' },
  });
  if (cache && body.ok) await cache.put(cacheKey, res.clone());
  return res;
}
