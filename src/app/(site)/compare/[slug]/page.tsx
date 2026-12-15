import { notFound } from "next/navigation";
import { compares } from "@/content/products";
import { CtaBand } from "@/components/site/Sections";
import { Check } from "lucide-react";

export function generateStaticParams() { return compares.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const c = compares.find((x) => x.slug === slug); return c ? { title: c.headline } : {}; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const c = compares.find((x) => x.slug === slug); if (!c) notFound();
  return (
    <>
      <section className="wrap py-20 text-center md:py-28"><p className="eyebrow mb-3">Compare</p><h1 className="h-xl mx-auto max-w-4xl" style={{ fontSize: "clamp(2.25rem,5vw,4.25rem)" }}>{c.headline}</h1><p className="lead mx-auto mt-6 max-w-2xl">{c.intro}</p></section>
      <section className="wrap"><div className="mx-auto max-w-4xl overflow-hidden rounded-main border border-ink/15">
        <div className="grid grid-cols-[1.6fr_1fr] bg-cream px-5 py-4 text-sm font-medium"><span>What to evaluate</span><span className="text-brand">CloseClock</span></div>
        {c.rows.map(([a, b]) => <div key={a} className="grid grid-cols-[1.6fr_1fr] items-center border-t border-ink/10 px-5 py-4 text-[15px]"><span>{a}</span><span className="flex items-center gap-2"><Check size={15} className="text-brand" />{b}</span></div>)}
      </div>
      <p className="mx-auto mt-4 max-w-4xl text-xs text-ink/50">Product names are trademarks of their respective owners. Evaluate {c.vs}'s current capabilities and pricing directly with {c.vs}; we do not make claims about their product here.</p></section>
      <CtaBand title="See the difference on your own close" />
    </>
  );
}
