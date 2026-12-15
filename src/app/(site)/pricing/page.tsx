import Link from "next/link";
import { Check } from "lucide-react";
import { plans, pricingFaq } from "@/content/plans";
import { quotes } from "@/content/customers";
import { Faq } from "@/components/site/Faq";
import { CtaBand } from "@/components/site/Sections";
import { LogoMark } from "@/components/Logo";

export const metadata = { title: "Pricing", description: "Start with one CloseClock module or run the whole platform." };

function Feat({ t }: { t: string }) { return <li className="flex gap-3 text-[14px] text-ink/80"><Check size={16} className="mt-0.5 shrink-0 text-brand" strokeWidth={3} />{t}</li>; }

export default function Pricing() {
  return (
    <>
      <section className="wrap py-20 text-center md:py-28">
        <h1 className="hd-1 fade-up" style={{ fontSize: "clamp(2.25rem,4.5vw,3.5rem)" }}>Our pricing plans</h1>
        <p className="lead fade-up mx-auto mt-6 max-w-md text-[15px]" style={{ animationDelay: ".1s" }}>CloseClock scales with you at every stage, whether you want to build on top of your ERP or replace it entirely.</p>
        <Link href="/schedule-demo" className="btn btn-dark fade-up mt-8" style={{ animationDelay: ".2s" }}>Schedule Demo</Link>
      </section>

      <section className="wrap">
        <div className="rounded-sm bg-cream px-4 py-16 md:px-14 md:py-20">
          <h2 className="hd-2 mx-auto max-w-2xl text-center">Start with one module or run the whole platform.</h2>
          <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_3fr]">
            <div className="flex flex-col rounded-main border border-brand bg-[#e9e1fb] p-6">
              <LogoMark size={26} />
              <h3 className="hd-2 mt-5" style={{ fontSize: "1.5rem" }}>ERP Replacement</h3>
              <span className="mt-2 w-fit rounded-full bg-brand/15 px-2 py-0.5 text-[11px] text-brand">Early access</span>
              <p className="mt-4 text-[14px]">Replace your ERP with the full Financial Data Platform, the agent-first system of record.</p>
              <Link href="/schedule-demo" className="btn btn-dark mt-5 w-full">Talk to us</Link>
              <hr className="my-6 border-ink/15" /><p className="mb-4 text-sm text-ink/60">What's included:</p>
              <ul className="space-y-4">{["Subledger automation that eliminates manual recurring entries", "Billing and Revenue suite", "Accounting policy enforcement through hard-coded workflows", "Analytics suite (custom reporting, flux analysis)", "Prism: in-app AI surfacing daily agent items for review", "Cash Management (matching, live bank feeds)", "Context-rich data foundation with every financial record", "Close Management"].map((t) => <Feat key={t} t={t} />)}</ul>
            </div>
            <div className="rounded-main bg-white p-4 md:p-6">
              <h3 className="hd-3 mb-5 text-center uppercase tracking-wide" style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "1.25rem" }}>Modules with your existing ERP</h3>
              <div className="grid gap-4 md:grid-cols-3">
                {plans.map((p) => (
                  <div key={p.id} className="flex flex-col rounded-main border border-brand/25 p-5">
                    <LogoMark size={22} />
                    <h4 className="mt-5 min-h-[3.5rem] uppercase" style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "1.4rem", lineHeight: 1.1 }}>{p.name}</h4>
                    <div className="mt-3"><span className="font-display text-4xl font-light">${p.price}</span><span className="text-sm text-ink/60"> / month</span></div>
                    <p className="mt-2 text-sm text-ink/70">{p.blurb}</p>
                    <Link href={`/signup?plan=${p.id}`} className="btn btn-dark mt-5 w-full">Get started</Link>
                    <hr className="my-6 border-ink/15" /><p className="mb-4 text-sm text-ink/60">What's included:</p>
                    <ul className="space-y-4">{p.features.map((t) => <Feat key={t} t={t} />)}</ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-6 text-center text-xs text-ink/50">Prices in USD, billed monthly. Every account starts with the close checklist and 10 free AI credits.</p>
        </div>
      </section>

      <section className="wrap py-24">
        <h2 className="hd-2 mx-auto max-w-2xl text-center">Customers trust us with their most complex challenges</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {quotes.slice(0, 3).map((q) => (
            <figure key={q.name} className="card flex flex-col justify-between p-7">
              <div><span className="font-display text-5xl leading-none">“</span><blockquote className="mt-3 text-[15px]">{q.quote}</blockquote></div>
              <figcaption className="mt-8 flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded bg-brand/10 font-display text-brand">{q.name.split(" ").map((n) => n[0]).join("")}</span><span className="text-sm"><b className="block font-medium">{q.name}</b><span className="text-ink/60">{q.role}, {q.company}</span></span></figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-ink/40">Sample customer quotes shown for illustration.</p>
      </section>

      <section className="wrap pb-24"><h2 className="hd-2 mb-12 text-center">Frequently asked questions</h2><Faq items={pricingFaq} /></section>
      <CtaBand title="Start with one module" secondary={{ label: "Create free account", href: "/signup" }} />
    </>
  );
}
