import { PageHero } from "@/components/site/PageHero";
import { DemoForm } from "@/components/site/DemoForm";
export const metadata = { title: "Partnership Advisory Board" };
export default function Page() {
  return (<><PageHero eyebrow="Partners" title="Partnership Advisory Board">A small group of partners who help shape the roadmap, the playbooks and the standards for CloseClock implementations.</PageHero>
    <section className="wrap pb-24"><div className="mx-auto max-w-xl card p-8"><DemoForm kind="partner" source="advisory-board" /></div></section></>);
}
