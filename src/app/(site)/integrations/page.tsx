import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { integrations } from "@/content/resources";
import { CtaBand } from "@/components/site/Sections";
export const metadata = { title: "Integrations" };
const Group = ({ t, items, note }: { t: string; items: string[]; note?: string }) => (
  <div className="mt-14"><h2 className="hd-2" style={{ fontSize: "1.75rem" }}>{t}</h2>{note && <p className="mt-2 text-sm text-ink/60">{note}</p>}
    <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">{items.map((i) => <div key={i} className="card flex h-24 items-center justify-center px-3 text-center text-[15px] font-medium">{i}</div>)}</div></div>);
export default function Page() {
  return (<><PageHero title="Your entire finance stack, now in one place">Bring in data from your ERP, payments, banks and business systems. Today you can import by CSV; native connectors are rolling out in the order below.</PageHero>
    <section className="wrap pb-16"><Group t="General ledgers" items={integrations.erp} note="CSV import available today. Native sync: roadmap." /><Group t="Spend, payments & payroll" items={integrations.payments} note="Roadmap." /><Group t="Data & AI" items={integrations.data} note="Claude and ChatGPT connect via the CloseClock MCP early-access program." />
      <div className="card mt-16 flex flex-col items-start justify-between gap-4 p-8 md:flex-row md:items-center"><div><h2 className="hd-2" style={{ fontSize: "1.5rem" }}>Looking for a specific tool?</h2><p className="mt-1 text-[15px] text-ink/70">Tell us what you use and we'll tell you where it is on the roadmap.</p></div><Link href="/contact?subject=Integration%20request" className="btn btn-dark">Request an integration</Link></div></section>
    <CtaBand title="Connect your stack" /></>);
}
