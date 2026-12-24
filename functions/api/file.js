/**
 * GET /api/file?report=&asset=&exp=&sig=
 * Streams a paid file straight from the private R2 bucket (binding REPORTS_BUCKET).
 * Links are created by /api/download after the sign-in and purchase checks, and
 * last 15 minutes. Range requests are supported so browsers can resume.
 */
import { REPORTS } from './_shared.js';
import { checkFileLink, describeAsset, hasBinding, locate } from './_storage.js';

const TYPES = {
  pdf: 'application/pdf',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  xls: 'application/vnd.ms-excel',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
};

function page(status, title, text) {
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title>
<body style="font-family:system-ui,sans-serif;background:#0B0B14;color:#eee;max-width:32rem;margin:20vh auto;padding:0 1.5rem;line-height:1.6"><h1 style="font-size:1.3rem">${title}</h1><p>${text}</p><p><a style="color:#F5B544" href="/account/">Go to your library</a> or email <a style="color:#F5B544" href="mailto:info@techadyant.com">info@techadyant.com</a> and we will send you the file.</p></body>`,
    { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } }
  );
}

/** Parse a single "bytes=" range. Returns null (send all), 'bad', or { offset, length }. */
export function parseRange(header, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header || '');
  if (!m || (!m[1] && !m[2])) return null;
  if (!m[1]) {
    const n = Math.min(Number(m[2]), size);
    return n ? { offset: size - n, length: n } : 'bad';
  }
  const start = Number(m[1]);
  const end = m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  return start >= size || end < start ? 'bad' : { offset: start, length: end - start + 1 };
}

async function serve({ request, env }, withBody) {
  const params = new URL(request.url).searchParams;
  const link = await checkFileLink(env, params);
  if (link === 'expired') return page(410, 'This download link has expired', 'Open your library and press the download button again.');
  const slug = params.get('report');
  const entry = Object.hasOwn(REPORTS, slug || '') ? REPORTS[slug] : null;
  if (link !== 'ok' || !entry) return page(403, 'This download link is not valid', 'Open your library and press the download button again.');
  const sorry = () => page(502, 'This file is temporarily unavailable', 'Your purchase is safe. Please try again in a few minutes.');
  if (!hasBinding(env)) return sorry();

  try {
    const item = describeAsset(entry, slug, params.get('asset'));
    const found = await locate(env, slug, entry, item);
    if (!found.ok) return sorry();
    const meta = await env.REPORTS_BUCKET.head(found.key);
    if (!meta) return sorry();

    const ifRange = request.headers.get('if-range');
    const range = ifRange && ifRange !== meta.httpEtag ? null : parseRange(request.headers.get('range'), meta.size);
    const headers = new Headers({
      'content-type': TYPES[found.key.split('.').pop().toLowerCase()] || 'application/octet-stream',
      'content-disposition': `attachment; filename="${item.filename.replace(/[^\x20-\x7e]|["\\]/g, '')}"; filename*=UTF-8''${encodeURIComponent(item.filename).replace(/['()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase())}`,
      'accept-ranges': 'bytes',
      etag: meta.httpEtag,
      'cache-control': 'private, no-store',
      'x-content-type-options': 'nosniff',
      'x-robots-tag': 'noindex',
    });
    if (range === 'bad') {
      headers.set('content-range', `bytes */${meta.size}`);
      return new Response(null, { status: 416, headers });
    }
    headers.set('content-length', String(range ? range.length : meta.size));
    if (range) headers.set('content-range', `bytes ${range.offset}-${range.offset + range.length - 1}/${meta.size}`);
    const status = range ? 206 : 200;
    if (!withBody) return new Response(null, { status, headers });
    const object = await env.REPORTS_BUCKET.get(found.key, range ? { range } : undefined);
    return object ? new Response(object.body, { status, headers }) : sorry();
  } catch (e) {
    console.error('file delivery failed', slug, (e && e.message) || e);
    return sorry();
  }
}

export const onRequestGet = (ctx) => serve(ctx, true);
export const onRequestHead = (ctx) => serve(ctx, false);
