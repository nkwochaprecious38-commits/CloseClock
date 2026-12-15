import { PageHero } from "@/components/site/PageHero";
export const metadata = { title: "Claude Skills Library" };
const skills = [["Month-end flux commentary", "Draft variance explanations from a trial balance export."], ["Bank reconciliation helper", "Propose matches for unmatched bank lines."], ["Close status summary", "Summarize what is blocking the close."], ["Revenue schedule checker", "Sanity-check recognition schedules against contract terms."]];
export default function Page() {
  return (<><PageHero title="Claude skills library">Reusable prompts and skills for accountants working with Claude. Pair them with CloseClock MCP (early access) for live data.</PageHero>
    <section className="wrap pb-24"><div className="grid gap-5 md:grid-cols-2">{skills.map(([t, d]) => <div key={t} className="card p-7"><h2 className="font-display text-2xl font-light uppercase">{t}</h2><p className="mt-2 text-[15px] text-ink/70">{d}</p></div>)}</div></section></>);
}
