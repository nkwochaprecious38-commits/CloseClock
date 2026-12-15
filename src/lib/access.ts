import { supabaseServer } from "@/lib/supabase/server";
import { plans, FREE_CREDITS, FREE_MODULES } from "@/content/plans";

export async function getAccess() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return null;
  const { data: ents } = await sb.from("cc_entitlements").select("plan,status,current_period_end").eq("user_id", user.id);
  const now = Date.now();
  const active = (ents ?? []).filter((e) => (e.status === "active" || e.status === "trialing") && (!e.current_period_end || new Date(e.current_period_end as string).getTime() > now));
  const modules = new Set<string>(FREE_MODULES);
  let credits = FREE_CREDITS;
  for (const e of active) { const p = plans.find((x) => x.id === e.plan); if (p) { p.modules.forEach((m) => modules.add(m)); credits += p.credits; } }
  const since = new Date(); since.setUTCDate(1); since.setUTCHours(0, 0, 0, 0);
  const { data: usage } = await sb.from("cc_usage_events").select("credits").eq("user_id", user.id).gte("created_at", since.toISOString());
  const used = (usage ?? []).reduce((s, u) => s + (u.credits as number), 0);
  return { sb, user, modules, activePlans: active.map((e) => e.plan as string), credits, used, remaining: Math.max(0, credits - used) };
}
