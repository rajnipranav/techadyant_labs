/**
 * POST /api/checkout  { report: <slug> }
 * Auth: Bearer <supabase access token>
 *
 * Creates a Razorpay order (price authoritative server-side), records a pending
 * order row, returns the data the browser needs to open Razorpay Checkout.
 * Grants nothing — entitlement is only written after a verified payment.
 */
import { REPORTS, json, getUserFromRequest } from './_shared.js';
import { describeAsset, locate } from './_storage.js';

export async function onRequestPost(context) {
  const { request, env } = context;
  try {
    if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET || !env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
      return json(503, { error: 'unconfigured', message: 'Payments are not configured yet.' });
    }

    const user = await getUserFromRequest(request, env);
    if (!user) return json(401, { error: 'auth_required', message: 'Please sign in to purchase.' });

    let body;
    try { body = await request.json(); } catch { return json(400, { error: 'bad_request', message: 'Bad request.' }); }
    const slug = body?.report;
    const entry = slug && REPORTS[slug];
    // A FREE report may still sell its Excel workbook on its own (tier 'data_only').
    const wantsWorkbookOnly = body?.tier === 'data_only';
    const workbookSale = Boolean(entry && entry.access === 'free' && wantsWorkbookOnly && entry.dataObject && entry.dataOnlyPriceInr);
    if (!workbookSale && (!entry || entry.access !== 'paid' || !entry.priceInr)) {
      return json(404, { error: 'not_purchasable', message: 'This report is not purchasable.' });
    }

    // Tier selection. Only the report / report+data tiers are offered here; the
    // data tier requires the report to actually have a data pack + a data price.
    const wantsData = !workbookSale && body?.tier === 'report_plus_data';
    if (wantsData && (!entry.dataObject || !entry.priceWithDataInr)) {
      return json(400, { error: 'no_data_tier', message: 'This report has no data pack.' });
    }
    const tier = workbookSale ? 'data_only' : wantsData ? 'report_plus_data' : 'report';

    // Never take money for a file we cannot deliver: check storage before creating the order.
    const needed = [...(workbookSale ? [] : [null]), ...(workbookSale || wantsData ? ['data'] : [])];
    for (const asset of needed) {
      const found = await locate(env, slug, entry, describeAsset(entry, slug, asset));
      if (!found.ok) {
        console.error('checkout blocked: file not deliverable', slug, asset || 'pdf', found.status);
        const what = asset === 'data' ? 'The data workbook for this report' : 'This report';
        return json(409, {
          error: 'file_unavailable',
          message: `${what} is temporarily unavailable. You have not been charged. Please email info@techadyant.com and we will help.`,
        });
      }
    }

    const priceInr = workbookSale ? entry.dataOnlyPriceInr : wantsData ? entry.priceWithDataInr : entry.priceInr;
    const amountPaise = priceInr * 100;
    // Razorpay receipt must be <= 40 chars. Report + user live in `notes`.
    const receipt = `r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: 'Basic ' + btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`),
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: 'INR',
        receipt,
        notes: { report: slug, user_id: user.id, email: user.email || '', tier },
      }),
    });
    if (!rzpRes.ok) {
      let detail = '';
      try { const e = await rzpRes.json(); detail = e?.error?.description || JSON.stringify(e); }
      catch { detail = `HTTP ${rzpRes.status}`; }
      return json(502, { error: 'razorpay_error', status: rzpRes.status, message: `Payment setup failed: ${detail}` });
    }
    const order = await rzpRes.json();

    // Record the pending order (service role).
    await fetch(`${env.SUPABASE_URL}/rest/v1/orders`, {
      method: 'POST',
      headers: {
        apikey: env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
        'content-type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        user_id: user.id,
        email: user.email || null,
        report_slug: slug,
        amount_inr: priceInr,
        currency: 'INR',
        status: 'created',
        razorpay_order_id: order.id,
        tier,
      }),
    });

    return json(200, {
      orderId: order.id,
      amount: amountPaise,
      currency: 'INR',
      keyId: env.RAZORPAY_KEY_ID,
      reportTitle: entry.title,
    });
  } catch (e) {
    return json(500, { error: 'exception', message: `Checkout error: ${e && e.message ? e.message : String(e)}` });
  }
}
