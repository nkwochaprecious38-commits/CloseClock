import { PageHero } from "@/components/site/PageHero";
import { glossary } from "@/content/resources";
export const metadata = { title: "Accounting Glossary" };
export default function Page() {
  const letters = Array.from(new Set(glossary.map((g) => g.term[0].toUpperCase()))).sort();
  return (<><PageHero title="Accounting glossary">Plain-English definitions of the terms finance teams use every close.</PageHero>
    <section className="wrap pb-24"><div className="mx-auto max-w-3xl"><div className="mb-10 flex flex-wrap gap-2">{letters.map((l) => <a key={l} href={`#${l}`} className="grid h-9 w-9 place-items-center rounded border border-ink/20 text-sm hover:border-brand hover:text-brand">{l}</a>)}</div>
      {letters.map((l) => <div key={l} id={l} className="scroll-mt-24 border-t border-ink/10 py-6"><div className="font-display text-4xl text-brand">{l}</div>{glossary.filter((g) => g.term[0].toUpperCase() === l).map((g) => <div key={g.term} className="mt-5"><h2 className="font-medium">{g.term}</h2><p className="mt-1 text-[15px] text-ink/70">{g.def}</p></div>)}</div>)}</div></section></>);
}
