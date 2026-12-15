import { PageHero } from "@/components/site/PageHero";
import { DemoForm } from "@/components/site/DemoForm";
export const metadata = { title: "Partners" };
export default function Page() {
  return (<><PageHero title="Partner with CloseClock">Accounting firms, fractional CFOs and implementation consultants: help clients close faster with CloseClock.</PageHero>
    <section className="wrap grid gap-5 md:grid-cols-3">{[["Referral partners", "Introduce clients and earn recurring revenue share."], ["Implementation partners", "Deliver onboarding and process redesign to CloseClock customers."], ["Technology partners", "Integrate your product with the CloseClock platform."]].map(([t, d]) => <div key={t} className="card p-8"><h3 className="font-display text-2xl font-light uppercase">{t}</h3><p className="mt-3 text-[15px] text-ink/70">{d}</p></div>)}</section>
    <section id="apply" className="wrap py-24"><div className="mx-auto max-w-xl"><h2 className="hd-2 mb-8 text-center">Become a partner</h2><div className="card p-8"><DemoForm kind="partner" source="partners" /></div></div></section></>);
}
