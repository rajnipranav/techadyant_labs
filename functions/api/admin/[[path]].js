/**
 * Admin BFF — Cloudflare Pages Function handling /api/admin/*.
 * Security: gated at the edge by Cloudflare Access (policy on /admin* and /api/admin/*).
 * Defence-in-depth: re-checks the Cf-Access-Authenticated-User-Email header here.
 * Holds the n8ndb service-role key server-side; never reaches the browser.
 * SID + signals come from n8ndb (N8NDB_URL); site pillar from the website project (SUPABASE_URL).
 */
const ADMIN_FALLBACK = 'praveenrajnipranav@gmail.com';

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}

async function rpc(base, key, fn, args) {
  const r = await fetch(`${base}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify(args || {}),
  });
  const t = await r.text();
  if (!r.ok) return { error: `rpc ${fn} → ${r.status}: ${t.slice(0, 300)}` };
  try { return { data: JSON.parse(t) }; } catch { return { data: t }; }
}

// --- Email broadcast helpers (subscriber management) ---
async function hmacHex(secret, message) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
async function unsubUrl(env, email) {
  const secret = env.UNSUBSCRIBE_SECRET || env.SUPABASE_SERVICE_ROLE_KEY || 'fallback-dev';
  const t = (await hmacHex(secret, email)).slice(0, 32);
  const base = env.SITE_URL || 'https://labs.techadyant.com';
  return `${base}/api/unsubscribe?e=${encodeURIComponent(email)}&t=${t}`;
}
function escHtml(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function mdToHtml(md) {
  return String(md || '').split(/\n{2,}/).map((b) => {
    const IMG = 'display:block;width:100%;max-width:360px;height:auto;margin:4px auto 6px;border-radius:8px;border:0';
    const h = escHtml(b)
      .replace(/\[!\[([^\]]*)\]\((https?:\/\/[^)]+)\)\]\((https?:\/\/[^)]+)\)/g, `<a href="$3"><img src="$2" alt="$1" width="360" style="${IMG}"></a>`)
      .replace(/!\[([^\]]*)\]\((https?:\/\/[^)]+)\)/g, `<img src="$2" alt="$1" width="360" style="${IMG}">`)
      .replace(/(^|[^"=])\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '$1<a href="$3" style="color:#818CF8">$2</a>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong style="color:#fff">$1</strong>')
      .replace(/\n/g, '<br>');
    return `<p style="font-size:15px;color:#C8C8D6;margin:0 0 14px">${h}</p>`;
  }).join('\n');
}
function emailShell(bodyHtml, unsub) {
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#0B0B14;color:#E8E8F0;font-family:-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.55"><table cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:560px;margin:0 auto"><tr><td><div style="font-family:'JetBrains Mono',ui-monospace,monospace;font-size:11px;letter-spacing:.18em;color:#F5B544;text-transform:uppercase;margin-bottom:18px">Techadyant Labs &middot; The Dispatch</div>${bodyHtml}<p style="font-size:13px;color:#9898A8;margin:24px 0 0;padding-top:18px;border-top:1px solid rgba(255,255,255,0.08)">&mdash; Techadyant Labs &middot; Bengaluru / Hyderabad, India &middot; <a href="https://labs.techadyant.com" style="color:#818CF8">labs.techadyant.com</a></p><p style="font-size:12px;color:#6F6F85;margin:14px 0 0">You are receiving this because you subscribed at labs.techadyant.com. <a href="${unsub}" style="color:#9898A8;text-decoration:underline">Unsubscribe</a>.</p></td></tr></table></body></html>`;
}
function textVersion(md, unsub) {
  return `${String(md || '').replace(/\[?!\[[^\]]*\]\((https?:\/\/[^)]+)\)(\]\((https?:\/\/[^)]+)\))?/g, '').replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '$1 ($2)')}\n\n--\nTechadyant Labs\nlabs.techadyant.com\n\nUnsubscribe: ${unsub}`;
}

async function sendComplyEmail(env, to, subject, innerHtml) {
  if (!env.RESEND_API_KEY || !to) return;
  const from = env.FROM_EMAIL || 'labs@techadyant.com';
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#1a2432;line-height:1.6;max-width:560px">${innerHtml}<p style="color:#667;font-size:12px;margin-top:22px">Techadyant Labs &middot; ComplyOS</p></div>`;
  await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: `Techadyant Labs <${from}>`, to: [to], subject, html, reply_to: from }),
  }).catch(() => {});
}
async function resendOne(env, { to, subject, html, text }) {
  const u = await unsubUrl(env, to);
  const payload = {
    from: `Techadyant Labs <${env.FROM_EMAIL || 'labs@techadyant.com'}>`,
    to: [to], subject, html, text,
    reply_to: env.FROM_EMAIL || 'labs@techadyant.com',
    headers: { 'List-Unsubscribe': `<${u}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
  };
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return r.ok;
}

const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

// Send one email with retry on 429 (rate limit) and 5xx. Resend's default limit
// is 2 requests/second, so bulk sends must be paced; this also backs off and
// honours Retry-After when a 429 still slips through. Returns {ok,status}.
async function sendWithRetry(env, { to, subject, html, text }, tries = 4) {
  const u = await unsubUrl(env, to);
  const payload = {
    from: `Techadyant Labs <${env.FROM_EMAIL || 'labs@techadyant.com'}>`,
    to: [to], subject, html, text,
    reply_to: env.FROM_EMAIL || 'labs@techadyant.com',
    headers: { 'List-Unsubscribe': `<${u}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
  };
  for (let attempt = 0; attempt < tries; attempt++) {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (r.ok) return { ok: true, status: r.status };
    if (r.status === 429 || r.status >= 500) {
      const ra = Number(r.headers.get('retry-after'));
      await sleep(Number.isFinite(ra) && ra > 0 ? ra * 1000 : 700 * (attempt + 1));
      continue;
    }
    let body = ''; try { body = (await r.text()).slice(0, 200); } catch {}
    return { ok: false, status: r.status, error: body };
  }
  return { ok: false, status: 429, error: 'rate-limited after retries' };
}

function b64urlDecode(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  return atob(s);
}
function b64urlBytes(s) {
  const bin = b64urlDecode(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
// Verify the Cloudflare Access session JWT (Cf-Access-Jwt-Assertion header or
// CF_Authorization cookie) against the team JWKS, return the email claim.
async function accessEmailFromJwt(request, env) {
  try {
    const configTeam = (env.CF_ACCESS_TEAM_DOMAIN || '').toLowerCase().trim();
    const expectedTeams = [
      configTeam,
      'lingering-union-aa4c.cloudflareaccess.com',
      'lining-union-aa4c.cloudflareaccess.com'
    ].filter(Boolean);

    let token = request.headers.get('Cf-Access-Jwt-Assertion');
    if (!token) {
      const m = (request.headers.get('Cookie') || '').match(/CF_Authorization=([^;]+)/);
      if (m) token = m[1];
    }
    if (!token) return { error: 'No Cf-Access-Jwt-Assertion header and no CF_Authorization cookie found' };
    const [h, p, s] = token.split('.');
    if (!h || !p || !s) return { error: 'JWT token has invalid format (does not contain 3 parts)' };
    let header, payload;
    try {
      header = JSON.parse(b64urlDecode(h));
      payload = JSON.parse(b64urlDecode(p));
    } catch (e) {
      return { error: `Failed to decode JWT header/payload: ${e.message}` };
    }
    if (payload.exp && Math.floor(Date.now() / 1000) > payload.exp) {
      return { error: `JWT has expired (exp: ${payload.exp}, current: ${Math.floor(Date.now() / 1000)})` };
    }

    if (!payload.iss) return { error: 'JWT payload is missing the iss (issuer) claim' };
    let issDomain = '';
    try {
      const issUrl = new URL(payload.iss);
      issDomain = issUrl.hostname.toLowerCase();
    } catch (e) {
      return { error: `Invalid URL format in iss claim: ${payload.iss}` };
    }

    if (!expectedTeams.includes(issDomain)) {
      return {
        error: `JWT issuer '${issDomain}' is not in the trusted team domains list`,
        trustedTeams: expectedTeams
      };
    }

    let certs;
    try {
      const certsRes = await fetch(`https://${issDomain}/cdn-cgi/access/certs`);
      if (!certsRes.ok) {
        return { error: `Failed to fetch certs from https://${issDomain}/cdn-cgi/access/certs: HTTP ${certsRes.status}` };
      }
      certs = await certsRes.json();
    } catch (e) {
      return { error: `Failed to fetch certs from https://${issDomain}/cdn-cgi/access/certs: ${e.message}` };
    }
    const jwk = (certs.keys || []).find((k) => k.kid === header.kid);
    if (!jwk) return { error: `No JWK key found for kid: ${header.kid}` };
    let key;
    try {
      key = await crypto.subtle.importKey('jwk',
        { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: 'RS256', ext: true },
        { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    } catch (e) {
      return { error: `Failed to import JWK key: ${e.message}` };
    }
    let ok;
    try {
      ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key,
        b64urlBytes(s), new TextEncoder().encode(`${h}.${p}`));
    } catch (e) {
      return { error: `Signature verification error: ${e.message}` };
    }
    if (!ok) return { error: 'Signature verification failed' };
    if (!payload.email) return { error: 'JWT payload has no email field' };
    return (payload.email || '').toLowerCase();
  } catch (e) {
    return { error: `Unexpected error in accessEmailFromJwt: ${e.message || String(e)}` };
  }
}

export async function onRequest(context) {
  const { request, env, params } = context;
  // Allowed admins: comma-separated ADMIN_EMAIL list (falls back to the brand email).
  const allow = (env.ADMIN_EMAIL || ADMIN_FALLBACK).toLowerCase().split(',').map((s) => s.trim()).filter(Boolean);
  const devBypass = env.DEV_ADMIN === 'true';
  // Identity: prefer the convenience header; otherwise verify the Access session
  // JWT (CF_Authorization cookie) — works even where the header isn't injected.
  let who = (request.headers.get('Cf-Access-Authenticated-User-Email') || '').toLowerCase();
  let jwtError = null;
  if (!who) {
    const res = await accessEmailFromJwt(request, env);
    if (res && typeof res === 'object' && 'error' in res) {
      jwtError = res.error;
    } else {
      who = res || '';
    }
  }
  if (!devBypass) {
    if (!who) {
      const cookieHeader = request.headers.get('Cookie') || '';
      const jwtHeader = request.headers.get('Cf-Access-Jwt-Assertion');
      return json(403, {
        error: 'no Access identity — log in via Cloudflare Access at /admin first (no header and no valid CF_Authorization cookie present)',
        details: jwtError || 'No Cf-Access-Jwt-Assertion header and no CF_Authorization cookie present',
        hasJwtHeader: !!jwtHeader,
        hasCookie: cookieHeader.includes('CF_Authorization='),
        cookieNames: cookieHeader.split(';').map(c => c.split('=')[0].trim())
      });
    }
    if (!allow.includes(who)) return json(403, { error: 'email not in ADMIN_EMAIL allow-list', got: who, expected: allow });
  }

  const N = env.N8NDB_URL, NK = env.N8NDB_SERVICE_ROLE_KEY;
  if (!N || !NK) return json(500, { error: 'n8ndb binding not configured (set N8NDB_URL, N8NDB_SERVICE_ROLE_KEY)' });
  const S = env.SUPABASE_URL, SK = env.SUPABASE_SERVICE_ROLE_KEY;

  const route = '/' + (params.path || []).join('/');
  const q = new URL(request.url).searchParams;

  try {
    if (route === '/overview')              return reply(await rpc(N, NK, 'sid_overview'));
    if (route === '/sid/capture')           return reply(await rpc(N, NK, 'sid_capture_grid'));
    if (route === '/sid/capture-history')   return reply(await rpc(N, NK, 'sid_capture_history', { p_corridor: q.get('corridor'), p_layer: q.get('layer') }));
    if (route === '/sid/entities')          return reply(await rpc(N, NK, 'sid_entities', { p_corridor: q.get('corridor'), p_type: q.get('type'), p_country: q.get('country'), p_search: q.get('q') }));
    if (route === '/sid/entity')            return reply(await rpc(N, NK, 'sid_entity_detail', { p_id: q.get('id') }));
    if (route === '/sid/chokepoints')       return reply(await rpc(N, NK, 'sid_chokepoints', { p_corridor: q.get('corridor') }));
    if (route === '/sid/candidates')        return reply(await rpc(N, NK, 'sid_candidates'));
    if (route === '/signals')               return reply(await rpc(N, NK, 'sid_recent_signals', {
      p_limit: Number(q.get('limit') || 120), p_corridor: q.get('corridor') || null, p_status: q.get('status') || 'active',
      p_q: q.get('q') || null, p_min_score: q.get('min_score') ? Number(q.get('min_score')) : null, p_signal_only: q.get('signal_only') === '1',
    }));
    if (route === '/signals/counts')         return reply(await rpc(N, NK, 'sid_signal_counts', { p_signal_only: q.get('signal_only') === '1' }));
    if (route === '/sid/sovereignty')       return reply(await rpc(N, NK, 'sid_sovereignty'));
    if (route === '/sid/momentum')          return reply(await rpc(N, NK, 'sid_momentum', { p_days: Number(q.get('days') || 30) }));
    if (route === '/recent-activity')       return reply(await rpc(N, NK, 'sid_recent_activity', { p_days: Number(q.get('days') || 7) }));
    if (route === '/lookups')               return reply(await rpc(N, NK, 'sid_lookups'));
    if (route === '/pipeline')              return reply(await rpc(N, NK, 'sid_pipeline'));
    if (route === '/promotion')             return reply(await rpc(N, NK, 'sid_promotion'));
    if (route === '/sid/rejected')          return reply(await rpc(N, NK, 'sid_rejected_candidates'));
    if (route === '/sid/figures')           return reply(await rpc(N, NK, 'sid_figures', { p_status: q.get('status') || 'final', p_q: q.get('q'), p_type: q.get('type') }));
    if (route === '/ops/workflows')         return reply(await rpc(N, NK, 'sid_workflow_status'));
    if (route === '/ops/runs')              return reply(await rpc(N, NK, 'sid_workflow_runs', { p_limit: Number(q.get('limit') || 40) }));

    if (request.method === 'POST' && route === '/sid/entity-save') {
      const b = await request.json();
      return reply(await rpc(N, NK, 'sid_save_entity', { p_id: b.id || null, p_name: b.name, p_type: b.type, p_country: b.country || '', p_description: b.description || '', p_watchlist: !!b.watchlist, p_corridors: b.corridors || [], p_aliases: b.aliases || [] }));
    }
    if (request.method === 'POST' && route === '/sid/entity-retire') {
      const b = await request.json();
      return reply(await rpc(N, NK, 'sid_retire_entity', { p_id: b.id, p_status: b.status || 'dormant' }));
    }
    if (request.method === 'POST' && route === '/sid/relationship-add') {
      const b = await request.json();
      return reply(await rpc(N, NK, 'sid_add_relationship', { p_src: b.src, p_tgt: b.tgt, p_rel: b.rel, p_magnitude: b.magnitude ?? null, p_unit: b.unit || '', p_desc: b.desc || '', p_verif: b.verif || 'single_source' }));
    }
    if (request.method === 'POST' && route === '/sid/relationship-close') {
      const b = await request.json();
      return reply(await rpc(N, NK, 'sid_close_relationship', { p_id: b.id, p_delete: !!b.delete }));
    }
    if (request.method === 'POST' && route === '/sid/capture-add') {
      const b = await request.json();
      return reply(await rpc(N, NK, 'sid_add_capture', { p_corridor: b.corridor, p_layer: b.layer, p_status: b.status, p_rationale: b.rationale || '', p_verif: b.verif || 'single_source', p_analyst: b.analyst || 'admin' }));
    }
    if (request.method === 'POST' && route === '/sid/restore') {
      const b = await request.json();
      return reply(await rpc(N, NK, 'sid_restore_candidate', { p_id: b.id }));
    }
    if (request.method === 'POST' && route === '/sid/stoplist-add') {
      const b = await request.json();
      return reply(await rpc(N, NK, 'sid_stoplist_add', { p_name: b.name, p_reason: b.reason || 'manual' }));
    }
    if (request.method === 'POST' && route === '/sid/figure-status') {
      const b = await request.json();
      return reply(await rpc(N, NK, 'sid_figure_set_status', { p_path: b.path, p_status: b.status }));
    }
    if (request.method === 'POST' && route === '/promotion/update') {
      const b = await request.json();
      return reply(await rpc(N, NK, 'sid_promotion_update', { p_slug: b.slug, p_channel: b.channel, p_status: b.status || null, p_clicks: b.clicks ?? null, p_downloads: b.downloads ?? null, p_signups: b.signups ?? null, p_inquiries: b.inquiries ?? null }));
    }
    if (request.method === 'POST' && route === '/candidacy/scan') {
      const fnUrl = `${N.replace(/\/+$/, '')}/functions/v1/sid-entity-extractor?min_india=8&limit=25`;
      try {
        const t0 = Date.now();
        const r = await fetch(fnUrl, { method: 'POST', headers: { 'content-type': 'application/json', apikey: NK, authorization: `Bearer ${NK}` } });
        const text = (await r.text()).slice(0, 400);
        let parsed; try { parsed = JSON.parse(text); } catch { parsed = { raw: text }; }
        return json(200, { ok: r.ok, status: r.status, ms: Date.now() - t0, ...parsed });
      } catch (e) { return json(502, { error: 'candidacy scan failed: ' + String(e) }); }
    }
    if (request.method === 'POST' && route === '/signals/status') {
      const b = await request.json();
      if (!['pending', 'kept', 'archived'].includes(b.status)) return json(400, { error: 'status must be pending|kept|archived' });
      return reply(await rpc(N, NK, 'sid_signal_set_status', { p_id: b.id, p_status: b.status }));
    }
    if (request.method === 'POST' && route === '/ops/trigger') {
      const b = await request.json();
      const wf = String(b.wf || '').toLowerCase();
      if (!['ingest', 'analyze', 'digest'].includes(wf)) return json(400, { error: 'unknown workflow (expected ingest|analyze|digest)' });
      const base = (env.N8N_WEBHOOK_BASE || '').replace(/\/+$/, '');
      if (!base) return json(500, { error: 'N8N_WEBHOOK_BASE not configured — set it in Cloudflare Pages env to your n8n webhook root, e.g. https://<your-n8n-host>/webhook' });
      const headers = { 'content-type': 'application/json' };
      if (env.N8N_WEBHOOK_TOKEN) headers['authorization'] = env.N8N_WEBHOOK_TOKEN;
      try {
        const t0 = Date.now();
        const r = await fetch(`${base}/${wf}`, { method: 'POST', headers, body: JSON.stringify({ source: 'admin-manual', by: who, at: new Date().toISOString() }) });
        const text = (await r.text()).slice(0, 500);
        return json(200, { ok: r.ok, status: r.status, ms: Date.now() - t0, body: text });
      } catch (e) { return json(502, { error: 'trigger failed: ' + String(e) }); }
    }

    if (route === '/sid/candidate-action' && request.method === 'POST') {
      const b = await request.json();
      let fn, args;
      if (b.action === 'promote') { fn = 'sid_promote_candidate'; args = { p_candidate_id: b.candidate_id, p_entity_type: b.entity_type, p_corridors: b.corridors || [], p_home_country: b.home_country || 'IN', p_aliases: b.aliases || [] }; }
      else if (b.action === 'reject') { fn = 'sid_reject_candidate'; args = { p_candidate_id: b.candidate_id, p_cooldown_days: b.cooldown_days || 90 }; }
      else if (b.action === 'merge') { fn = 'sid_merge_candidate'; args = { p_candidate_id: b.candidate_id, p_into_entity: b.into_entity }; }
      else return json(400, { error: 'unknown action' });
      return reply(await rpc(N, NK, fn, args));
    }

    if (route === '/sales')             return reply(await rpc(S, SK, 'admin_sales'));
    if (route === '/feedback')          return reply(await rpc(S, SK, 'admin_feedback'));
    if (request.method === 'POST' && route === '/feedback/update') {
      const b = await request.json();
      return reply(await rpc(S, SK, 'admin_feedback_update', { p_id: b.id, p_status: b.status || null, p_note: b.note ?? null }));
    }
    if (route === '/radar')             return reply(await rpc(S, SK, 'admin_radar'));
    if (request.method === 'POST' && route === '/radar/save') {
      const b = await request.json();
      return reply(await rpc(S, SK, 'admin_radar_save', {
        p_id: b.id || null, p_topic: b.topic, p_description: b.description ?? null, p_research_type: b.research_type ?? null,
        p_status: b.status || null, p_linked_slug: b.linked_slug ?? null, p_linked_type: b.linked_type ?? null,
        p_from_demand: b.from_demand ?? null, p_sort: b.sort ?? null, p_is_public: b.is_public ?? null,
      }));
    }
    if (request.method === 'POST' && route === '/radar/delete') {
      const b = await request.json();
      return reply(await rpc(S, SK, 'admin_radar_delete', { p_id: b.id }));
    }
    if (route === '/subscribers/stats') return reply(await rpc(S, SK, 'subscriber_stats'));
    if (route === '/subscribers/list')  return reply(await rpc(S, SK, 'subscriber_list', { p_source: q.get('source') || null, p_q: q.get('q') || null, p_limit: Number(q.get('limit') || 500), p_offset: Number(q.get('offset') || 0) }));
    if (request.method === 'POST' && route === '/subscribers/test-welcome') {
      if (!env.RESEND_API_KEY) return json(500, { error: 'RESEND_API_KEY not configured' });
      const to = who || (env.ADMIN_EMAIL || ADMIN_FALLBACK).split(',')[0].trim();
      const u = await unsubUrl(env, to);
      const body = "Welcome to **The Dispatch** — Techadyant Labs' infrequent strategic-intelligence brief on India's industrial systems.\n\nLong-form reports, intelligence signals and executive briefings on semiconductors, AI infrastructure, critical minerals, defence and enterprise-software sovereignty. No sponsored coverage. No spam.\n\nStart with our [latest reports](https://labs.techadyant.com/reports/) and explore [The Atlas](https://labs.techadyant.com/research/) — our live map of India's industrial import-dependencies.";
      const okw = await resendOne(env, { to, subject: '[PREVIEW] Welcome to The Dispatch — Techadyant Labs', html: emailShell(mdToHtml(body), u), text: textVersion(body, u) });
      return okw ? json(200, { ok: true, sent_to: to }) : json(502, { error: 'Resend rejected the preview' });
    }
    if (request.method === 'POST' && route === '/subscribers/resend-welcome') {
      if (!env.RESEND_API_KEY) return json(500, { error: 'RESEND_API_KEY not configured' });
      if (!S || !SK) return json(500, { error: 'website Supabase not configured' });
      const b = await request.json().catch(() => ({}));
      const to = String(b.email || '').trim().toLowerCase();
      if (!to || !to.includes('@')) return json(400, { error: 'valid email required' });
      // Only re-send to a genuine, still-active subscriber.
      const chk = await fetch(`${S}/rest/v1/subscribers?select=email&unsubscribed=eq.false&email=eq.${encodeURIComponent(to)}&limit=1`, { headers: { apikey: SK, Authorization: `Bearer ${SK}` } });
      const found = chk.ok ? await chk.json() : [];
      if (!Array.isArray(found) || !found.length) return json(404, { error: 'not an active subscriber' });
      const u = await unsubUrl(env, to);
      const body = "Welcome to **The Dispatch** — Techadyant Labs' infrequent strategic-intelligence brief on India's industrial systems.\n\nLong-form reports, intelligence signals and executive briefings on semiconductors, AI infrastructure, critical minerals, defence and enterprise-software sovereignty. No sponsored coverage. No spam.\n\nStart with our [latest reports](https://labs.techadyant.com/reports/) and explore [The Atlas](https://labs.techadyant.com/research/) — our live map of India's industrial import-dependencies.";
      const okw = await resendOne(env, { to, subject: 'Welcome to The Dispatch — Techadyant Labs', html: emailShell(mdToHtml(body), u), text: textVersion(body, u) });
      if (okw) {
        await fetch(`${S}/rest/v1/subscribers?email=eq.${encodeURIComponent(to)}`, {
          method: 'PATCH',
          headers: { apikey: SK, Authorization: `Bearer ${SK}`, 'content-type': 'application/json', Prefer: 'return=minimal' },
          body: JSON.stringify({ welcome_sent: true, welcome_sent_at: new Date().toISOString() }),
        }).catch(() => {});
      }
      return okw ? json(200, { ok: true, sent_to: to }) : json(502, { error: 'Resend rejected the send' });
    }
    if (route === '/broadcasts')        return reply(await rpc(S, SK, 'broadcast_list'));
    if (route === '/broadcast')         return reply(await rpc(S, SK, 'broadcast_get', { p_id: q.get('id') }));

    if (request.method === 'POST' && route === '/broadcasts/save') {
      const b = await request.json();
      return reply(await rpc(S, SK, 'broadcast_save', { p_id: b.id || null, p_subject: b.subject || '(untitled)', p_body: b.body || '', p_segment: b.segment || 'all', p_report_slug: b.report_slug || null }));
    }
    if (request.method === 'POST' && route === '/broadcasts/delete') {
      const b = await request.json();
      return reply(await rpc(S, SK, 'broadcast_delete', { p_id: b.id }));
    }
    if (request.method === 'POST' && (route === '/broadcasts/test' || route === '/broadcasts/send')) {
      if (!env.RESEND_API_KEY) return json(500, { error: 'RESEND_API_KEY not configured' });
      if (!S || !SK) return json(500, { error: 'website Supabase not configured' });
      const b = await request.json();
      const got = await rpc(S, SK, 'broadcast_get', { p_id: b.id });
      if (got.error || !got.data) return json(404, { error: 'broadcast not found' });
      const bc = got.data;
      const html = emailShell(mdToHtml(bc.body_md), '');
      if (route === '/broadcasts/test') {
        const to = who || (env.ADMIN_EMAIL || ADMIN_FALLBACK).split(',')[0].trim();
        const u = await unsubUrl(env, to);
        const ok = await resendOne(env, { to, subject: `[TEST] ${bc.subject}`, html: emailShell(mdToHtml(bc.body_md), u), text: textVersion(bc.body_md, u) });
        if (!ok) return json(502, { error: 'Resend rejected the test send' });
        await rpc(S, SK, 'broadcast_mark_test', { p_id: bc.id });
        return json(200, { ok: true, sent_to: to });
      }
      if (bc.status === 'sent') return json(409, { error: 'this broadcast was already sent' });
      let recipients;
      if (typeof bc.segment === 'string' && bc.segment.startsWith('emails:')) {
        // Explicit recipient list (send to selected). Filter to ACTIVE subscribers
        // only, so unsubscribed people are never emailed even if selected.
        const requested = [...new Set(bc.segment.slice(7).split(',').map((s) => s.trim().toLowerCase()).filter(Boolean))];
        if (!requested.length) return json(400, { error: 'no emails selected' });
        const inList = requested.map((e) => encodeURIComponent(e)).join(',');
        const sr = await fetch(`${S}/rest/v1/subscribers?select=email&unsubscribed=eq.false&email=in.(${inList})`, { headers: { apikey: SK, Authorization: `Bearer ${SK}` } });
        recipients = sr.ok ? (await sr.json()).map((x) => x.email) : [];
      } else {
        const rcptRes = await rpc(S, SK, 'broadcast_recipients', { p_segment: bc.segment });
        recipients = Array.isArray(rcptRes.data) ? rcptRes.data : [];
      }
      if (!recipients.length) return json(400, { error: 'no active recipients for this segment' });
      if (recipients.length > 500) return json(400, { error: `segment has ${recipients.length} recipients (>500). Use Resend Broadcasts for lists this large.` });
      // Send sequentially, paced to stay under Resend's 2 req/sec limit, with
      // retry/backoff per message. The old code fired 20 in parallel, which
      // tripped the rate limit and silently dropped the 429s — the cause of the
      // "15/25 sent" partial broadcasts. ~550ms between sends ≈ 1.8/sec.
      let sent = 0;
      const failures = [];
      for (let i = 0; i < recipients.length; i++) {
        const to = recipients[i];
        const u = await unsubUrl(env, to);
        const res = await sendWithRetry(env, {
          to, subject: bc.subject,
          html: emailShell(mdToHtml(bc.body_md), u),
          text: textVersion(bc.body_md, u),
        });
        if (res.ok) sent++;
        else failures.push(to);
        if (i < recipients.length - 1) await sleep(550);
      }
      const marked = await rpc(S, SK, 'broadcast_mark_sent', { p_id: bc.id, p_recipients: recipients.length, p_sent: sent });
      return json(200, { ok: true, recipients: recipients.length, sent, failed: failures.length, failures: failures.slice(0, 100), broadcast: marked.data });
    }

    if (route === '/site') {
      if (!S || !SK) return json(200, { configured: false });
      const subs = await fetch(`${S}/rest/v1/subscribers?select=email`, { headers: { apikey: SK, Authorization: `Bearer ${SK}`, Prefer: 'count=exact', Range: '0-0' } });
      const subCount = (subs.headers.get('content-range') || '').split('/')[1] || null;
      const commR = await fetch(`${S}/rest/v1/commission_inquiries?select=id,name,email,created_at&order=created_at.desc&limit=10`, { headers: { apikey: SK, Authorization: `Bearer ${SK}` } });
      const commission = commR.ok ? await commR.json() : [];
      return json(200, { configured: true, subscribers: subCount, commission });
    }

    // ---- ComplyOS access approvals (service role on the website project) ----
    if (route.startsWith('/comply/')) {
      if (!S || !SK) return json(500, { error: 'SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not configured' });
      const H = { apikey: SK, Authorization: `Bearer ${SK}`, 'content-type': 'application/json' };
      const rest = (path, init) => fetch(`${S}/rest/v1/${path}`, { headers: H, ...init });
      if (route === '/comply/count') {
        const r = await rest('cv2_access_requests?select=id&status=eq.pending', { headers: { ...H, Prefer: 'count=exact', Range: '0-0' } });
        return json(200, { pending: Number((r.headers.get('content-range') || '').split('/')[1] || 0) });
      }
      if (route === '/comply/requests') {
        const [rq, al] = await Promise.all([
          rest('cv2_access_requests?select=id,email,status,requested_at,decided_at,decided_by&order=requested_at.desc&limit=300'),
          rest('comply_allowlist?select=email,note,created_at&order=created_at.asc'),
        ]);
        if (!rq.ok || !al.ok) return json(502, { error: 'could not read access tables (has supabase/comply-v2-access-requests.sql been applied?)' });
        return json(200, { requests: await rq.json(), allowlist: await al.json() });
      }
      if (request.method === 'POST') {
        const b = await request.json().catch(() => ({}));
        const now = new Date().toISOString();
        if (route === '/comply/approve' || route === '/comply/allow') {
          let email = String(b.email || '').trim().toLowerCase();
          let reqId = b.id || null;
          if (route === '/comply/approve') {
            const r = await rest(`cv2_access_requests?select=id,email&id=eq.${encodeURIComponent(b.id)}&limit=1`);
            const row = r.ok ? (await r.json())[0] : null;
            if (!row) return json(404, { error: 'request not found' });
            email = row.email.toLowerCase(); reqId = row.id;
          }
          if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json(400, { error: 'valid email required' });
          const ex = await rest(`comply_allowlist?select=email&email=ilike.${encodeURIComponent(email)}&limit=1`);
          if (ex.ok && !(await ex.json()).length) {
            const ins = await rest('comply_allowlist', { method: 'POST', body: JSON.stringify({ email, note: `approved by ${who || 'admin'} on ${now.slice(0, 10)}` }) });
            if (!ins.ok) return json(502, { error: 'allowlist insert failed: ' + (await ins.text()).slice(0, 200) });
          }
          await rest(`cv2_access_requests?email=ilike.${encodeURIComponent(email)}`, { method: 'PATCH', body: JSON.stringify({ status: 'approved', decided_at: now, decided_by: who || 'admin' }) });
          await sendComplyEmail(env, email, 'Your ComplyOS access is approved', `<p>Good news: your account (${escHtml(email)}) has been approved for ComplyOS.</p><p><a href="${(env.SITE_URL || 'https://labs.techadyant.com')}/comply2/" style="display:inline-block;background:#1a3557;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none">Open ComplyOS</a></p><p style="color:#667;font-size:13px">Sign in with the same email you registered with.</p>`);
          return json(200, { ok: true, email });
        }
        if (route === '/comply/reject' || route === '/comply/revoke') {
          const r = await rest(`cv2_access_requests?select=id,email&id=eq.${encodeURIComponent(b.id)}&limit=1`);
          const row = r.ok ? (await r.json())[0] : null;
          if (!row) return json(404, { error: 'request not found' });
          await rest(`comply_allowlist?email=ilike.${encodeURIComponent(row.email)}`, { method: 'DELETE' });
          await rest(`cv2_access_requests?id=eq.${row.id}`, { method: 'PATCH', body: JSON.stringify({ status: 'rejected', decided_at: now, decided_by: who || 'admin' }) });
          return json(200, { ok: true, email: row.email });
        }
      }
      return json(404, { error: 'unknown comply route', route });
    }

    return json(404, { error: 'unknown route', route });
  } catch (e) {
    return json(500, { error: String(e) });
  }

  function reply(res) { return res.error ? json(502, { error: res.error }) : json(200, res.data); }
}
