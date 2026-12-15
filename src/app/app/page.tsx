import Link from "next/link";
import { getAccess } from "@/lib/access";
import { PageTitle, Panel, Stat, Empty } from "@/components/app/ui";
import { moduleLabels } from "@/content/plans";
import { money } from "@/lib/calc";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const a = await getAccess(); if (!a) redirect("/login");
  const { sb } = a;
  const [{ data: periods }, { data: recs }, { data: flux }, { data: cash }, { data: runs }, { data: contracts }] = await Promise.all([
    sb.from("cc_close_periods").select("id,name,status").order("created_at", { ascending: false }).limit(1),
    sb.from("cc_reconciliations").select("status"),
    sb.from("cc_flux_reports").select("id,title,rows,created_at").order("created_at", { ascending: false }).limit(1),
    sb.from("cc_cash_runs").select("title,match_rate,created_at").order("created_at", { ascending: false }).limit(1),
    sb.from("cc_monitor_runs").select("findings,created_at").order("created_at", { ascending: false }).limit(1),
    sb.from("cc_contracts").select("total_amount"),
  ]);
  const period = periods?.[0];
  const { data: tasks } = period ? await sb.from("cc_close_tasks").select("status").eq("period_id", period.id) : { data: [] as { status: string }[] };
  const done = (tasks ?? []).filter((t) => t.status === "done").length; const total = tasks?.length ?? 0;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const reconDone = (recs ?? []).filter((r) => r.status === "reconciled").length;
  const flagged = ((flux?.[0]?.rows as { flagged: boolean }[]) ?? []).filter((r) => r.flagged).length;
  return (
    <>
      <PageTitle title="Dashboard" sub={period ? `Current period: ${period.name}` : "Create a close period to get started."} actions={<Link href="/app/close" className="btn btn-dark">Open close checklist</Link>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Close progress" value={`${pct}%`} sub={`${done} of ${total} tasks done`} />
        <Stat label="Reconciled accounts" value={`${reconDone}/${recs?.length ?? 0}`} sub="across all periods" />
        <Stat label="Flagged flux accounts" value={flagged} sub={flux?.[0]?.title ?? "No flux report yet"} />
        <Stat label="AI credits left" value={a.remaining} sub={`${a.used} of ${a.credits} used this month`} />
      </div>
      <div className="mt-6 h-2 overflow-hidden rounded-full bg-ink/10"><div className="h-full rounded-full bg-brand transition-all" style={{ width: `${pct}%` }} /></div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Panel title="Recent activity">
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between"><span>Latest cash match run</span><span className="text-ink/60">{cash?.[0] ? `${cash[0].title} · ${cash[0].match_rate}%` : "None yet"}</span></li>
            <li className="flex justify-between"><span>Latest monitor run</span><span className="text-ink/60">{runs?.[0] ? `${(runs[0].findings as unknown[]).length} findings` : "None yet"}</span></li>
            <li className="flex justify-between"><span>Contracts under management</span><span className="text-ink/60">{contracts?.length ?? 0} · {money((contracts ?? []).reduce((s, c) => s + Number(c.total_amount), 0))}</span></li>
          </ul>
        </Panel>
        <Panel title="Your modules">
          <ul className="grid grid-cols-2 gap-2 text-sm">{Object.entries(moduleLabels).map(([k, v]) => <li key={k} className={`rounded px-3 py-2 ${a.modules.has(k) ? "bg-emerald-50 text-emerald-800" : "bg-ink/5 text-ink/50"}`}>{v}{!a.modules.has(k) && " 🔒"}</li>)}</ul>
          {a.activePlans.length === 0 && <p className="mt-4 text-sm text-ink/60">You're on the free tier. <Link href="/app/billing" className="underline">Unlock more modules</Link>.</p>}
        </Panel>
      </div>
      {!period && <div className="mt-8"><Empty>No close periods yet. <Link href="/app/close" className="underline">Create your first one</Link>.</Empty></div>}
    </>
  );
}
