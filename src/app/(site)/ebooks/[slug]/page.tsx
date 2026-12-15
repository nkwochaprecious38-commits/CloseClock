import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/PageHero";
import { DemoForm } from "@/components/site/DemoForm";
const books: Record<string, { t: string; d: string }> = {
  "mastering-the-month-end-close": { t: "Mastering the month-end close", d: "A step-by-step guide to a faster, calmer close." },
  "ai-mandate-playbook": { t: "AI mandate playbook", d: "How to set an AI policy for your finance team." },
  "the-closeclock-times": { t: "The CloseClock Times", d: "A quarterly digest of what's changing in finance and accounting." },
};
export function generateStaticParams() { return Object.keys(books).map((slug) => ({ slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const b = books[(await params).slug]; if (!b) notFound();
  return (<><PageHero eyebrow="Free download" title={b.t}>{b.d}</PageHero><section className="wrap pb-24"><div className="card mx-auto max-w-xl p-8"><p className="mb-6 text-sm text-ink/70">Leave your details and we'll email you the download link when it publishes.</p><DemoForm kind="download" source={(await params).slug} /></div></section></>);
}
