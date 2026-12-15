import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { supabaseAdmin } from "@/lib/supabase/server";
import { plans } from "@/content/plans";

export const runtime = "nodejs";

/** Verify Stripe's signature: header "t=timestamp,v1=hmac" over `${t}.${rawBody}` with the endpoint secret. */
function verify(raw: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = parts.t; const sigs = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex");
  return sigs.some((s) => s.length === expected.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
}
function planFromAmount(cents: number | null | undefined) {
  const map = process.env.STRIPE_PRICE_MAP; void map; // price-id mapping can be added; amount is the fallback used here
  return plans.find((p) => p.price * 100 === cents)?.id ?? null;
}

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET; const admin = supabaseAdmin();
  if (!secret || !admin) return NextResponse.json({ error: "Webhook not configured (STRIPE_WEBHOOK_SECRET / SUPABASE_SERVICE_ROLE_KEY)." }, { status: 500 });
  const raw = await req.text();
  if (!verify(raw, req.headers.get("stripe-signature"), secret)) return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  const event = JSON.parse(raw);
  const obj = event.data?.object ?? {};

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    if (obj.payment_status !== "paid" && obj.payment_status !== "no_payment_required") return NextResponse.json({ received: true, skipped: "unpaid" });
    const userId = obj.client_reference_id as string | undefined; const plan = planFromAmount(obj.amount_total);
    if (!userId || !plan) return NextResponse.json({ received: true, skipped: "no user or unknown plan" });
    const end = obj.mode === "payment" ? new Date(Date.now() + 31 * 86400000).toISOString() : null;
    const { error } = await admin.from("cc_entitlements").upsert({ user_id: userId, plan, status: "active", stripe_customer_id: obj.customer ?? null, stripe_subscription_id: obj.subscription ?? null, stripe_session_id: obj.id, current_period_end: end }, { onConflict: "user_id,plan" });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    await admin.from("cc_notifications").insert({ user_id: userId, title: "Payment confirmed", body: `Your ${plans.find((p) => p.id === plan)!.name} plan is now active.` });
  }
  if (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
    const status = event.type === "customer.subscription.deleted" ? "canceled" : obj.status === "active" || obj.status === "trialing" ? "active" : obj.status;
    const end = obj.current_period_end ? new Date(obj.current_period_end * 1000).toISOString() : null;
    await admin.from("cc_entitlements").update({ status, current_period_end: end }).eq("stripe_subscription_id", obj.id);
  }
  return NextResponse.json({ received: true });
}
