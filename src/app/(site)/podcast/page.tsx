import { PageHero } from "@/components/site/PageHero";
import { NewsletterForm } from "@/components/site/DemoForm";
export const metadata = { title: "Podcast" };
export default function Page() {
  return (<><PageHero title="The CloseClock podcast">Conversations with controllers, CFOs and finance engineers about what's changing in accounting. Episodes launch soon.</PageHero><section className="wrap pb-24"><div className="mx-auto max-w-md"><p className="mb-3 text-center text-sm">Get notified when we publish:</p><NewsletterForm label="Notify me" /></div></section></>);
}
