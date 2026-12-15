import Link from "next/link";
import { notFound } from "next/navigation";
import { solutions, solutionBySlug } from "@/content/products";
import { CtaBand, QuoteBand } from "@/components/site/Sections";
import { Faq } from "@/components/site/Faq";
import { Check } from "lucide-react";
import { Mock } from "@/components/mocks/Mocks";

export function generateStaticParams() { return solutions.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const s = solutionBySlug((await params).slug); return s ? { title: s.name, description: s.intro } : {}; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const s = solutionBySlug((await params).slug); if (!s) notFound();
  return (
    <>
      <section className="wrap py-20 text-center md:py-28">
        <p className="eyebrow mb-3">Solutions</p>
        <h1 className="h-xl mx-auto max-w-5xl" style={{ fontSize: "clamp(2.25rem,5vw,4.25rem)" }}>{s.headline}</h1>
        <p className="lead mx-auto mt-6 max-w-2xl">{s.intro}</p>
        <div className="mt-8 flex justify-center gap-3"><Link href="/schedule-demo" className="btn btn-dark">Schedule a demo</Link><Link href={s.app} className="btn btn-outline">Try it free</Link></div>
      </section>
      <section className="wrap"><div className="grid gap-5 rounded-sm bg-cream p-6 md:grid-cols-2 md:p-14">
        <div><h2 className="hd-2">What you get</h2><ul className="mt-8 space-y-5">{s.points.map((x) => <li key={x.t} className="flex gap-3"><Check size={18} className="mt-0.5 shrink-0 text-brand" /><div><b className="font-medium">{x.t}</b><p className="text-[15px] text-ink/70">{x.d}</p></div></li>)}</ul></div>
        <div className="flex items-center justify-center [&>*]:max-w-full"><Mock k={s.slug.includes("variance") ? "ai" : s.slug.includes("bank") ? "match" : s.slug.includes("reconciliation") ? "recon" : "checklist"} /></div>
      </div></section>
      <section className="wrap py-20 md:py-28"><h2 className="hd-2 text-center">How it works</h2>
        <ol className="mt-12 grid gap-5 md:grid-cols-4">{s.steps.map((t, i) => <li key={t} className="card p-6"><span className="font-display text-4xl text-brand">{i + 1}</span><p className="mt-4 text-[15px]">{t}</p></li>)}</ol></section>
      <QuoteBand />
      <section className="wrap py-20"><h2 className="hd-2 mb-10 text-center">Questions</h2><Faq items={s.faq} /></section>
      <CtaBand title="See it on your own data" />
    </>
  );
}
