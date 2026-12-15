import Link from "next/link";
import { Product, productBySlug } from "@/content/products";
import { Mock, AppMock } from "@/components/mocks/Mocks";
import { LogoStrip, CtaBand, QuoteBand } from "@/components/site/Sections";
import { Reveal } from "@/components/site/Reveal";
import { ArrowRight } from "lucide-react";

export function ProductPage({ p }: { p: Product }) {
  return (
    <>
      <section className="wrap pt-4">
        <div className="grid overflow-hidden rounded-sm md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col justify-center bg-cream px-6 py-16 md:px-12 md:py-24">
            {p.early && <span className="mb-4 w-fit rounded-full bg-brand/10 px-2.5 py-1 text-xs text-brand">Early access</span>}
            <h1 className="hd-1 fade-up max-w-md" style={{ fontSize: "clamp(2.25rem,4vw,3.5rem)" }}>{p.headline}</h1>
            <p className="lead fade-up mt-6 max-w-md" style={{ animationDelay: ".1s" }}>{p.intro}</p>
            <div className="fade-up mt-8 flex flex-wrap gap-3" style={{ animationDelay: ".2s" }}>
              <Link href="/schedule-demo" className="btn btn-dark">Schedule Demo</Link>
              {p.app && <Link href={p.app} className="btn btn-outline">Try it free</Link>}
            </div>
          </div>
          <div className="dotgrid-wrap relative min-h-[22rem] overflow-hidden bg-brand p-6 md:p-10">
            <div className="dotgrid absolute inset-0 opacity-30 [mask-image:linear-gradient(135deg,#000,transparent_45%)]" />
            <div className="relative mx-auto max-w-xl translate-x-4 md:translate-x-10"><AppMock /></div>
          </div>
        </div>
      </section>

      {p.trusted && <div className="mt-10"><LogoStrip label="Trusted by hundreds of public & private accounting teams" /></div>}

      {p.command && (
        <section className="wrap py-20 text-center md:py-28">
          <Reveal><h2 className="hd-1 mx-auto max-w-3xl">{p.command.title}</h2><p className="lead mx-auto mt-6 max-w-2xl text-[15px]">{p.command.body}</p></Reveal>
        </section>
      )}

      <section className="wrap space-y-6 py-6">
        {p.blocks.map((b, i) => (
          <Reveal key={b.title}>
            <div className={`grid items-center gap-10 rounded-sm px-6 py-14 md:grid-cols-2 md:px-16 md:py-24 ${i % 2 === 0 ? "bg-cream" : "bg-white border border-ink/10"}`}>
              <div className={i % 2 ? "md:order-2" : ""}>
                <h2 className="hd-2 max-w-sm">{b.title}</h2>
                <div className="rule my-6" />
                <div className="max-w-md space-y-4 text-[15px]">{b.body.map((t, k) => <p key={k}>{t}</p>)}</div>
              </div>
              <div className="flex justify-center [&>*]:max-w-full"><Mock k={b.mock} /></div>
            </div>
          </Reveal>
        ))}
      </section>

      <QuoteBand />

      <section className="wrap py-10">
        <h3 className="mb-5 text-sm uppercase tracking-wide text-ink/50">Related</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {p.related.map((s) => { const r = productBySlug(s); return r ? (
            <Link key={s} href={r.slug === "financial-data-platform" ? "/financial-data-platform" : `/product/${r.slug}`} className="card group flex items-center justify-between p-5 hover:border-brand/40">
              <div><div className="text-xs text-brand">{r.eyebrow}</div><div className="mt-1">{r.name}</div></div><ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </Link>) : null; })}
        </div>
      </section>
      <CtaBand title={p.cta} />
    </>
  );
}
