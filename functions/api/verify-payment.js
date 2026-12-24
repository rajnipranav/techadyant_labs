/**
 * POST /api/verify-payment
 *   { razorpay_order_id, razorpay_payment_id, razorpay_signature, report }
 * Auth: Bearer <supabase access token>
 *
 * Verifies the Razorpay client signature and, if valid, marks the order paid
 * and grants the entitlement immediately (for instant unlock). The webhook is
 * the redundant, authoritative backup in case the browser never returns.
 */
import { REPORTS, json, getUserFromRequest, hmacSha256Hex, safeEqual, markOrderPaid, grantEntitlement, getOrder, assignInvoiceNo, sendReceiptEmail, claimReceipt, upsertSubscriber } from './_shared.js';

export async function onRequestPost(context) {
  const { request, env } = context;

  if (!env.RAZORPAY_KEY_SECRET || !env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
    return json(503, { error: 'unconfigured' });
  }

  const user = await getUserFromRequest(request, env);
  if (!user) return json(401, { error: 'auth_required' });

  let body;
  try { body = await request.json(); } catch { return json(400, { error: 'bad_request' }); }
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body || {};
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return json(400, { error: 'missing_fields' });
  }

  const expected = await hmacSha256Hex(env.RAZORPAY_KEY_SECRET, `${razorpay_order_id}|${razorpay_payment_id}`);
  if (!safeEqual(expected, razorpay_signature)) {
    return json(400, { error: 'invalid_signature' });
  }

  // Report and tier come from the order recorded at checkout, never from the client:
  // the Razorpay signature covers the order and payment ids, not the report name.
  const order = await getOrder(env, razorpay_order_id);
  const report = order?.report_slug;
  if (!report || !REPORTS[report]) {
    // The payment is genuine; the webhook unlocks the report from the order's own notes.
    return json(503, { error: 'order_lookup_failed' });
  }
  const tier = order.tier || 'report';

  await markOrderPaid(env, razorpay_order_id, razorpay_payment_id);
  await grantEntitlement(env, { userId: user.id, email: user.email, slug: report, tier });

  // Invoice number + confirmation/receipt email (never block the unlock on these).
  const invoiceNo = await assignInvoiceNo(env, razorpay_order_id);
  const entry = REPORTS[report] || {};
  await upsertSubscriber(env, user.email, 'purchase');
  if (await claimReceipt(env, razorpay_order_id)) {
    await sendReceiptEmail(env, {
      email: user.email, title: entry.title, slug: report, tier,
      amountInr: order?.amount_inr, invoiceNo, orderId: razorpay_order_id, paymentId: razorpay_payment_id,
    });
  }

  return json(200, { ok: true, tier, invoiceNo });
}
