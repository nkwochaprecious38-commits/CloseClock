import Link from "next/link";
import { cases } from "@/content/customers";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand, LogoStrip } from "@/components/site/Sections";
export const metadata = { title: "Customer Stories" };
export default function Page() {
  return (<>
    <PageHero title="Customer stories">See how finance teams use CloseClock to close faster and with more confidence. (Sample stories shown for illustration.)</PageHero>
    <LogoStrip />
    <section className="wrap py-16"><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {cases.map((c) => (
        <Link key={c.slug} href={`/cases/${c.slug}`} className="card group flex flex-col p-6 transition hover:border-brand/40">
          <span className="text-xl font-semibold">{c.company}</span><span className="mt-1 text-xs text-ink/50">{c.industry} · {c.size}</span>
          <h2 className="mt-8 flex-1 font-display text-2xl font-light leading-tight">{c.title}</h2>
          <div className="mt-8 flex gap-6">{c.stats.slice(0, 2).map((s) => <div key={s.label}><div className="font-display text-3xl text-brand">{s.value}</div><div className="text-xs text-ink/60">{s.label}</div></div>)}</div>
          <span className="mt-6 text-sm underline underline-offset-4 group-hover:text-brand">View Case Study →</span>
        </Link>))}
    </div></section>
    <CtaBand title="See CloseClock in action" />
  </>);
}
