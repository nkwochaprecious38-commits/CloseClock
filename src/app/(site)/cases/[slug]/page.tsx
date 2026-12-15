import Link from "next/link";
import { notFound } from "next/navigation";
import { cases } from "@/content/customers";
import { CtaBand } from "@/components/site/Sections";
export function generateStaticParams() { return cases.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const c = cases.find((x) => x.slug === slug); return c ? { title: c.title } : {}; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const c = cases.find((x) => x.slug === slug); if (!c) notFound();
  const sec = (t: string, ps: string[]) => (<div className="mt-12"><h2 className="hd-2" style={{ fontSize: "1.75rem" }}>{t}</h2><div className="mt-4 space-y-4 text-[16px] leading-relaxed">{ps.map((p, i) => <p key={i}>{p}</p>)}</div></div>);
  return (<>
    <section className="wrap pt-4"><div className="rounded-sm bg-brand px-6 py-20 text-white md:px-14">
      <Link href="/customer-stories" className="text-sm text-white/70 hover:text-white">← Customer stories</Link>
      <p className="mt-8 text-2xl font-semibold">{c.company}</p>
      <h1 className="hd-1 mt-4 max-w-4xl">{c.title}</h1>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">{c.stats.map((s) => <div key={s.label} className="rounded-main border border-white/30 p-5"><div className="font-display text-5xl font-light">{s.value}</div><div className="mt-1 text-sm text-white/80">{s.label}</div></div>)}</div>
    </div></section>
    <section className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_20rem]">
      <article className="max-w-2xl">{sec("The challenge", c.challenge)}{sec("The solution", c.solution)}{sec("The results", c.result)}
        <figure className="mt-12 rounded-main bg-olive p-8 text-white"><blockquote className="font-display text-2xl font-light">“{c.quote.quote}”</blockquote><figcaption className="mt-4 text-sm text-white/80">{c.quote.name}, {c.quote.role} at {c.quote.company}</figcaption></figure>
        <p className="mt-6 text-xs text-ink/40">This is a sample story shown for illustration.</p></article>
      <aside className="card h-fit space-y-4 p-6 text-sm">{[["Industry", c.industry], ["Company size", c.size], ["ERP", c.erp]].map(([a, b]) => <div key={a}><div className="text-ink/50">{a}</div><div>{b}</div></div>)}</aside>
    </section>
    <CtaBand title="Write your own story" />
  </>);
}
