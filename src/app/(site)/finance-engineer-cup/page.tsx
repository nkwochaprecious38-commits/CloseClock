import { PageHero } from "@/components/site/PageHero";
import { NewsletterForm } from "@/components/site/DemoForm";
export const metadata = { title: "Finance Engineer Cup" };
export default function Page() {
  return (<><PageHero eyebrow="Community" title="Finance engineer cup">A friendly competition for finance and accounting builders. Details for the next cup will be announced here.</PageHero><section className="wrap pb-24"><div className="mx-auto max-w-md"><NewsletterForm label="Get updates" /></div></section></>);
}
