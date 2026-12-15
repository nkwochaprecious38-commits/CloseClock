import { PageHero } from "@/components/site/PageHero";
import { NewsletterForm } from "@/components/site/DemoForm";
export const metadata = { title: "Finance Engineer Newsletter" };
export default function Page() {
  return (<><PageHero eyebrow="For builders" title="Finance engineer newsletter">Practical notes on building with financial data: MCP, agents, data models and the tools that connect them.</PageHero><section className="wrap pb-24"><div className="mx-auto max-w-md"><NewsletterForm /></div></section></>);
}
