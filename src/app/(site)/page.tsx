import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroEmailForm } from "@/components/site/DemoForm";
import { LogoStrip, CtaBand } from "@/components/site/Sections";
import { Faq } from "@/components/site/Faq";
import { Reveal } from "@/components/site/Reveal";
import { Mock, FlowMock } from "@/components/mocks/Mocks";
import { productCards, builders, stats, homeFaq } from "@/content/home";
import { SHOW_SAMPLE_NOTE } from "@/content/customers";

export default function Home() {
  return (
    <>
      {/* 1 · Hero */}
      <section className="bg-brand text-white">
        <div className="wrap flex min-h-[calc(100vh-3.5rem)] max-h-[45rem] flex-col items-center justify-center py-16 text-center">
          <Link href="/financial-data-platform" className="fade-up mb-9 inline-flex items-center gap-3 rounded-sm bg-white/85 px-3 py-1.5 text-[13px] text-ink backdrop-blur">
            CloseClock opens early access to Ledger <span className="text-ink/50">Learn more</span>
          </Link>
          <h1 className="h-xl fade-up max-w-[62rem]" style={{ animationDelay: ".08s" }}>The close platform for finance teams.</h1>
          <p className="lead fade-up mt-8 max-w-[38rem] text-white/95" style={{ animationDelay: ".16s" }}>
            Run your month-end close, cash matching and revenue schedules on top of your ERP, or grow into a full replacement when you're ready. CloseClock gives your team and your agents one shared workspace with a record of every action.
          </p>
          <div className="fade-up mt-8 w-full" style={{ animationDelay: ".24s" }}><HeroEmailForm /></div>
        </div>
      </section>

      {/* 2 · Customer logos */}
      <LogoStrip />

      {/* 3 · Products */}
      <section className="wrap py-20 md:py-28">
        <Reveal><p className="eyebrow mb-3">Our Products</p><h2 className="hd-1">Solve one problem. Then run all of finance.</h2></Reveal>
        <div className="mt-14 grid gap-5 lg:grid-cols-6">
          {productCards.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 80} className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
              <Link href={c.href} className="group card flex h-full min-h-[34rem] flex-col p-6 transition hover:border-brand/40 hover:shadow-[0_12px_40px_rgba(112,54,255,.10)]">
                <div className="flex items-start justify-between"><span className="text-[15px] text-brand">{c.title}</span><ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></div>
                <h3 className="mt-2 text-[1.0625rem] font-normal">{c.sub}</h3>
                <div className="flex flex-1 items-center justify-center py-8">{c.mock && <div className="flex w-full justify-center [&>*]:max-w-full"><Mock k={c.mock} /></div>}</div>
                <ul className="space-y-3 text-[14px] text-ink/70">
                  {c.bullets.map((b) => <li key={b} className="flex gap-3"><ArrowRight size={13} className="mt-1 shrink-0 text-ink/40" />{b}</li>)}
                </ul>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4 · Build once */}
      <section className="bg-gradient-to-b from-white via-[#ece6ff] to-white py-20 md:py-28">
        <div className="wrap">
          <Reveal><h2 className="h-xl mx-auto max-w-4xl text-center" style={{ fontSize: "clamp(2.5rem,6vw,4.75rem)" }}>Build once, automate forever.</h2></Reveal>
          <Reveal className="mx-auto mt-14 max-w-5xl"><FlowMock /></Reveal>
        </div>
      </section>

      {/* 5 · Builders */}
      <section className="bg-ink py-20 text-white md:py-28">
        <div className="wrap">
          <Reveal>
            <h2 className="hd-1">Built for the builders.</h2>
            <p className="lead mt-5 max-w-2xl text-white/80">The Financial Data Platform replaces your ERP by working as a data lake with accounting logic on top. Built for finance engineers, it exposes hundreds of tools over MCP, runs background agents, and includes an app builder inside the platform.</p>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {builders.map((b, i) => (
              <Reveal key={b.title} delay={i * 80}>
                <div className="flex h-full flex-col rounded-main border border-white/15 bg-white/[.04] p-5">
                  <div className="flex min-h-[19rem] items-center justify-center overflow-hidden rounded bg-white/[.06] p-3 text-ink [&>*]:max-w-full"><Mock k={b.mock} /></div>
                  <h3 className="mt-6 font-medium">{b.title}</h3>
                  <p className="mt-1 flex-1 text-[15px] text-white/75">{b.text}</p>
                  <Link href={b.href} className="mt-6 text-sm underline underline-offset-4 hover:text-white/70">Learn more</Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6 · Outcome */}
      <section className="bg-brand py-20 text-white md:py-28">
        <div className="wrap">
          <Reveal><h2 className="hd-1">The outcome</h2><p className="mt-5 max-w-xl text-[15px] text-white/90">Teams on CloseClock compress time to close, trust their numbers, and show up as partners to the business.</p></Reveal>
          <div className="mt-12 grid auto-rows-[15rem] gap-5 md:grid-cols-4 md:grid-rows-2">
            {stats.map((s, i) => (
              <Reveal key={i} delay={i * 70} className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}>
                <div className={`relative flex h-full min-h-[15rem] flex-col justify-between overflow-hidden rounded-main border border-white/30 p-5 ${i === 0 ? "bg-gradient-to-b from-brand via-brand to-ink" : i % 2 ? "bg-gradient-to-br from-[#8f66ff] to-[#4d1fd6]" : ""}`}>
                  <span className="text-xl font-semibold tracking-tight opacity-90">{s.c}</span>
                  <div><div className="font-display text-6xl font-light md:text-7xl">{s.v}</div><div className="mt-1 text-[13px] text-white/85">{s.l}</div></div>
                </div>
              </Reveal>
            ))}
          </div>
          {SHOW_SAMPLE_NOTE && <p className="mt-6 text-xs text-white/60">Illustrative sample metrics for launch.</p>}
        </div>
      </section>

      {/* 7 · FAQ */}
      <section className="wrap py-24 md:py-32">
        <h2 className="hd-2 mb-14 text-center">Frequently asked questions</h2>
        <Faq items={homeFaq} />
      </section>

      {/* 8 · CTA */}
      <CtaBand title="Accounting, engineered" secondary={{ label: "Learn more about FDP", href: "/financial-data-platform" }} />
    </>
  );
}
