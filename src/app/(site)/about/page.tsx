import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/Sections";
import { Reveal } from "@/components/site/Reveal";
export const metadata = { title: "About" };
const values = [["Love the game", "Accounting is a craft. We respect the work and the people who do it."], ["Own the outcome", "We measure ourselves by your close, not by our feature list."], ["Earn the right", "Solve one problem well and the next one becomes ours to solve."], ["Brick by brick", "Durable products are built in small, verified steps."]];
export default function Page() {
  return (<>
    <PageHero title="We're building the operating system for finance teams.">Finance teams spend the first week of every month proving last month's numbers. We think the close should be a by-product of the work, not a project on top of it.</PageHero>
    <section className="wrap py-10"><Reveal className="grid gap-10 rounded-sm bg-cream p-8 md:grid-cols-2 md:p-16">
      <h2 className="hd-2">There's a better way to do accounting.</h2>
      <div className="space-y-4 text-[16px]"><p>The tools most finance teams rely on were built around posting journal entries and exporting spreadsheets. They record what happened, but make it hard to understand why.</p><p>CloseClock brings tasks, balances, evidence and explanations into one workspace, so reviewers see the numbers, the support and the story at once.</p></div>
    </Reveal></section>
    <section className="wrap py-20 text-center"><p className="eyebrow">Our mission</p><h2 className="hd-1 mx-auto mt-3 max-w-3xl">Empower every business to have perfect financial clarity.</h2></section>
    <section className="wrap"><div className="grid gap-5 md:grid-cols-4">{values.map(([t, d]) => <div key={t} className="card p-6"><h3 className="font-display text-2xl font-light uppercase">{t}</h3><p className="mt-3 text-[15px] text-ink/70">{d}</p></div>)}</div></section>
    <section className="wrap py-20"><h2 className="hd-2 text-center">Our team works remotely, across time zones</h2><div className="mt-10 grid gap-5 md:grid-cols-3">{["Americas", "Europe", "Asia-Pacific"].map((o) => <div key={o} className="card p-8 text-center"><div className="font-display text-3xl font-light uppercase">{o}</div><p className="mt-2 text-sm text-ink/60">Distributed team hubs</p></div>)}</div></section>
    <CtaBand title="Join the team transforming finance work" primary={{ label: "See open roles", href: "/careers" }} secondary={{ label: "Talk to us", href: "/contact" }} />
  </>);
}
