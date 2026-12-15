import { PageHero } from "@/components/site/PageHero";
import { NewsletterForm } from "@/components/site/DemoForm";
export const metadata = { title: "Newsletter" };
export default function Page() {
  return (<><PageHero title="The CloseClock newsletter">One short email a month with new templates, close tips and product updates.</PageHero><section className="wrap pb-24"><div className="mx-auto max-w-md"><NewsletterForm /></div></section></>);
}
