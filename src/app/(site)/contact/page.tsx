import { PageHero } from "@/components/site/PageHero";
import { DemoForm } from "@/components/site/DemoForm";
export const metadata = { title: "Contact" };
export default async function Page({ searchParams }: { searchParams: Promise<{ subject?: string }> }) {
  const sp = await searchParams;
  return (<><PageHero title="Contact us">Questions about the product, pricing or support? Send us a note and we'll reply within one business day.</PageHero><section className="wrap pb-24"><div className="card mx-auto max-w-xl p-8">{sp.subject && <p className="mb-4 text-sm text-brand">Regarding: {sp.subject}</p>}<DemoForm kind="contact" source={sp.subject || "contact"} /></div></section></>);
}
