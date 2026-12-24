/**
 * Storage access for paid files, shared by download.js, file.js and download-health.js.
 *
 * Preferred: the R2 bucket binding REPORTS_BUCKET (Pages > Settings > Bindings).
 *   A binding has no access key, so nothing can expire, be revoked or be mistyped.
 * Fallback: the S3 API with R2_ACCESS_KEY_ID / R2_SECRET_ACCESS_KEY, used only
 *   while the binding is not configured.
 */
import { AwsClient } from 'aws4fetch';
import { hmacSha256Hex, safeEqual } from './_shared.js';

const S3_TTL = 90; // presigned S3 URL lifetime, seconds
const LINK_TTL = 15 * 60; // /api/file link lifetime; long enough to resume on a slow connection

export const hasBinding = (env) => Boolean(env.REPORTS_BUCKET && typeof env.REPORTS_BUCKET.get === 'function');
const hasS3 = (env) => Boolean(env.R2_S3_ENDPOINT && env.R2_BUCKET && env.R2_ACCESS_KEY_ID && env.R2_SECRET_ACCESS_KEY);
export const storageMode = (env) => (hasBinding(env) ? 'binding' : hasS3(env) ? 's3' : null);

/** RFC 3986 encoding of an object key, preserving "/", so SigV4 accepts spaces and apostrophes. */
export function encodeKey(key) {
  return String(key)
    .split('/')
    .map((seg) => encodeURIComponent(seg).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase()))
    .join('/');
}

const s3 = (env) =>
  new AwsClient({ accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY, service: 's3', region: 'auto' });
const s3Url = (env, key) => `${env.R2_S3_ENDPOINT.replace(/\/$/, '')}/${env.R2_BUCKET}/${encodeKey(key)}`;

/** { ok, status }: 200 found, 404 missing, 403 key rejected, 0 unreachable. */
export async function headObject(env, key) {
  try {
    if (hasBinding(env)) {
      const o = await env.REPORTS_BUCKET.head(key);
      return o ? { ok: true, status: 200 } : { ok: false, status: 404 };
    }
    const res = await s3(env).fetch(s3Url(env, key), { method: 'HEAD' });
    return { ok: res.ok, status: res.status };
  } catch (e) {
    return { ok: false, status: 0, error: (e && e.message) || String(e) };
  }
}

/** Which object an asset maps to. asset: null (PDF) | 'data' | 'deck'. */
export function describeAsset(entry, slug, asset) {
  if (asset === 'data' && entry.dataObject) {
    const ext = /\.xls$/i.test(entry.dataObject) ? 'xls' : 'xlsx';
    return { asset: 'data', label: `data (${ext})`, key: entry.dataObject, filename: entry.dataFilename || `${slug}.${ext}` };
  }
  if (asset === 'deck' && entry.deckObject) {
    return { asset: 'deck', label: 'deck (pptx)', key: entry.deckObject, filename: entry.deckFilename || `${slug}.pptx` };
  }
  return { asset: 'pdf', label: 'report (pdf)', key: entry.object, filename: entry.filename || `${slug}.pdf` };
}

/** Find the object, trying known alternative names only when the main one is truly missing. */
export async function locate(env, slug, entry, item) {
  const head = await headObject(env, item.key);
  if (head.ok || head.status !== 404) return { ...head, key: item.key };
  const bare = item.key.replace(/^data\//, '');
  const alternates =
    item.asset === 'data'
      ? [item.key.replace(/\.xlsx$/i, '.xls'), bare, bare.replace(/\.xlsx$/i, '.xls'), `data/${slug}.xlsx`, `data/${slug}.xls`]
      : item.asset === 'pdf'
        ? [`${slug}.pdf`, entry.filename]
        : [];
  for (const key of new Set(alternates)) {
    if (!key || key === item.key) continue;
    const h = await headObject(env, key);
    if (h.ok) return { ...h, key };
  }
  return { ...head, key: item.key };
}

export async function presignS3(env, key, filename) {
  const u = new URL(s3Url(env, key));
  u.searchParams.set('X-Amz-Expires', String(S3_TTL));
  u.searchParams.set('response-content-disposition', `attachment; filename="${filename.replace(/"/g, '')}"`);
  const signed = await s3(env).sign(u.toString(), { method: 'GET', aws: { signQuery: true } });
  return { url: signed.url, expiresIn: S3_TTL };
}

// ── Signed links to /api/file ──
// The browser navigates to the link, so it cannot carry the sign-in header. The
// signature proves /api/download already checked the buyer's purchase.
const linkSecret = (env) => env.DOWNLOAD_SIGNING_SECRET || env.SUPABASE_SERVICE_ROLE_KEY;
const linkMessage = (slug, asset, exp) => `techadyant-file-link:v1:${slug}:${asset}:${exp}`;

export async function createFileLink(env, slug, asset, now = Date.now()) {
  const exp = Math.floor(now / 1000) + LINK_TTL;
  const sig = await hmacSha256Hex(linkSecret(env), linkMessage(slug, asset, exp));
  const q = new URLSearchParams({ report: slug, asset, exp: String(exp), sig });
  return { url: `/api/file?${q}`, expiresIn: LINK_TTL };
}

/** 'ok' | 'expired' | 'invalid' */
export async function checkFileLink(env, params, now = Date.now()) {
  const slug = params.get('report') || '';
  const asset = params.get('asset') || '';
  const exp = params.get('exp') || '';
  if (!linkSecret(env) || !/^\d{10}$/.test(exp)) return 'invalid';
  const expected = await hmacSha256Hex(linkSecret(env), linkMessage(slug, asset, exp));
  if (!safeEqual(expected, params.get('sig') || '')) return 'invalid';
  return Number(exp) * 1000 < now ? 'expired' : 'ok';
}
