import Link from "next/link";
import { logos, quotes, cases, SHOW_SAMPLE_NOTE } from "@/content/customers";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function LogoStrip({ label }: { label?: string }) {
  const row = [...logos, ...logos];
  return (
    <section className="border-b border-ink/10 bg-white py-8 overflow-hidden">
      {label && <p className="mb-6 text-center text-[15px] text-ink/60">{label}</p>}
      <div className="flex w-max marquee">
        {row.map((l, i) => (
          <div key={i} className="flex w-[12.5rem] shrink-0 flex-col items-center gap-2.5 px-4">
            <span className="flex h-9 items-center gap-1.5 text-[1.35rem] font-semibold tracking-tight text-ink/85"><span className="text-brand text-lg">{l.glyph}</span>{l.name}</span>
            {l.case ? <Link href={`/cases/${l.slug}`} className="rounded border border-ink/15 bg-cream px-2 py-0.5 text-[11px] hover:border-brand hover:text-brand">Case Study</Link> : <span className="h-5" />}
          </div>
        ))}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, children, center = false }: { eyebrow?: string; title: React.ReactNode; children?: React.ReactNode; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-4xl"}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="hd-1">{title}</h2>
      {children && <div className={`lead mt-5 ${center ? "" : "max-w-2xl"}`}>{children}</div>}
    </div>
  );
}

export function CtaBand({ title = "Close with confidence", primary = { label: "Schedule a demo", href: "/schedule-demo" }, secondary }: { title?: string; primary?: { label: string; href: string }; secondary?: { label: string; href: string } }) {
  return (
    <section className="wrap py-10">
      <Reveal className="rounded-sm bg-cream px-6 py-24 text-center md:py-32">
        <h2 className="h-xl mx-auto max-w-5xl">{title}</h2>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href={primary.href} className="btn btn-dark">{primary.label}</Link>
          {secondary && <Link href={secondary.href} className="btn btn-outline">{secondary.label}</Link>}
        </div>
      </Reveal>
    </section>
  );
}

export function QuoteBand({ q = quotes[3], caseSlug = "orbital", tone = "olive" }: { q?: typeof quotes[number]; caseSlug?: string; tone?: "olive" | "brand" }) {
  const c = cases.find((x) => x.slug === caseSlug);
  return (
    <section className="wrap py-6">
      <Reveal className={`grid gap-10 rounded-sm p-6 text-white md:grid-cols-[minmax(0,26rem)_1fr] md:p-10 lg:p-14 ${tone === "olive" ? "bg-olive" : "bg-brand"}`}>
        <div className="grid aspect-[4/4.4] place-items-center rounded-sm bg-olive-mid">
          <div className="grid h-40 w-40 place-items-center rounded-full bg-white/70 font-display text-6xl text-olive">{q.name.split(" ").map((n) => n[0]).join("")}</div>
        </div>
        <div className="flex flex-col justify-center">
          <span className="font-display text-6xl leading-none">“</span>
          <p className="font-display text-xl font-light leading-snug md:text-[1.7rem]">{q.quote}</p>
          <div className="mt-6 text-[15px]">{q.name}</div>
          <div className="text-sm text-white/70">{q.role}, {q.company}</div>
          {c && <Link href={`/cases/${c.slug}`} className="btn btn-dark mt-7 w-fit">Read {q.company} Case Study</Link>}
        </div>
      </Reveal>
      {SHOW_SAMPLE_NOTE && <p className="mt-3 text-center text-xs text-ink/40">Sample customer story shown for illustration.</p>}
    </section>
  );
}

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="inline-flex items-center gap-1.5 text-[15px] underline underline-offset-4 hover:text-brand">{children}<ArrowRight size={14} /></Link>;
}
