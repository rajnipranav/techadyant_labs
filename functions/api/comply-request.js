/**
 * POST /api/comply-request — a signed-in user who is not yet approved for ComplyOS registers an access request.
 * Idempotent: one row per user. On the FIRST request the admin is emailed (Resend → INBOX_LABS).
 * Returns { status: 'approved' | 'pending' | 'rejected' }. Uses the service role server-side only.
 */
import { json, getUserFromRequest } from './_shared.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function onRequestPost({ request, env }) {
  try {
    const user = await getUserFromRequest(request, env);
    if (!user || !user.email) return json(401, { error: 'sign in first' });
    const S = env.SUPABASE_URL, SK = env.SUPABASE_SERVICE_ROLE_KEY;
    const h = { apikey: SK, Authorization: `Bearer ${SK}`, 'content-type': 'application/json' };
    const email = user.email.toLowerCase();

    const al = await fetch(`${S}/rest/v1/comply_allowlist?select=email&email=ilike.${encodeURIComponent(email)}&limit=1`, { headers: h });
    if (al.ok && (await al.json()).length) return json(200, { status: 'approved' });

    const ins = await fetch(`${S}/rest/v1/cv2_access_requests?on_conflict=user_id`, {
      method: 'POST', headers: { ...h, Prefer: 'resolution=ignore-duplicates,return=representation' },
      body: JSON.stringify({ user_id: user.id, email }),
    });
    const created = ins.ok ? await ins.json() : [];
    if (created.length) {
      await notifyAdmin(env, email);
      await fetch(`${S}/rest/v1/cv2_access_requests?id=eq.${created[0].id}`, { method: 'PATCH', headers: h, body: JSON.stringify({ admin_notified_at: new Date().toISOString() }) });
    }
    const cur = await fetch(`${S}/rest/v1/cv2_access_requests?select=status&user_id=eq.${user.id}&limit=1`, { headers: h });
    const rows = cur.ok ? await cur.json() : [];
    return json(200, { status: rows[0]?.status || 'pending' });
  } catch (e) {
    return json(500, { error: 'request failed' });
  }
}

async function notifyAdmin(env, email) {
  if (!env.RESEND_API_KEY) return;
  const from = env.FROM_EMAIL || 'labs@techadyant.com';
  const to = env.INBOX_LABS || (env.ADMIN_EMAIL || 'praveenrajnipranav@gmail.com').split(',')[0].trim();
  const site = env.SITE_URL || 'https://labs.techadyant.com';
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#1a2432;line-height:1.6">
<p><strong>New ComplyOS sign-up awaiting approval</strong></p>
<p>${esc(email)} has created an account and is waiting for access.</p>
<p><a href="${site}/admin/comply/" style="display:inline-block;background:#1a3557;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none">Review and approve</a></p>
<p style="color:#667;font-size:12px">Sent automatically by ComplyOS. You must be signed in to the admin area to approve.</p></div>`;
  await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: `Techadyant Labs <${from}>`, to: [to], subject: `ComplyOS sign-up awaiting approval: ${email}`, html }),
  }).catch(() => {});
}
