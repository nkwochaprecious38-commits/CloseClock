import { redirect } from "next/navigation";
import { getAccess } from "@/lib/access";
import { PageTitle, Panel, Stat } from "@/components/app/ui";
export default async function Page() {
  const a = await getAccess(); if (!a) redirect("/login");
  const { data: ev } = await a.sb.from("cc_usage_events").select("kind,credits,created_at,meta").order("created_at", { ascending: false }).limit(25);
  const pct = a.credits ? Math.min(100, (a.used / a.credits) * 100) : 0;
  return (<>
    <PageTitle title="Usage & credits" sub="AI actions use credits. Your allowance resets on the first of each month (UTC)." />
    <div className="grid gap-4 sm:grid-cols-3"><Stat label="Monthly allowance" value={a.credits} /><Stat label="Used" value={a.used} /><Stat label="Remaining" value={a.remaining} /></div>
    <div className="mt-6 h-2 rounded-full bg-ink/10"><div className={`h-full rounded-full ${pct > 85 ? "bg-red-500" : "bg-brand"}`} style={{ width: `${pct}%` }} /></div>
    <Panel title="Recent AI activity" className="mt-8">{!ev?.length ? <p className="text-sm text-ink/50">No AI usage yet.</p> : <ul className="divide-y divide-ink/10 text-sm">{ev.map((e, i) => <li key={i} className="flex justify-between py-2.5"><span>{e.kind.replace("_", " ")}</span><span className="text-ink/50">{e.credits} credit{e.credits === 1 ? "" : "s"} · {new Date(e.created_at).toLocaleString()}</span></li>)}</ul>}</Panel>
  </>);
}
