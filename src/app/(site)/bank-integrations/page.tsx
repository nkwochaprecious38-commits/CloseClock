import { PageHero } from "@/components/site/PageHero";
import { integrations } from "@/content/resources";
import { CtaBand } from "@/components/site/Sections";
import Link from "next/link";
export const metadata = { title: "Bank Integrations" };
export default function Page() {
  return (<><PageHero title="Bank coverage for cash matching">Upload statements from any bank as CSV today. Live feeds are rolling out for the institutions below.</PageHero>
    <section className="wrap pb-16"><div className="grid grid-cols-2 gap-3 md:grid-cols-4">{integrations.banks.map((b) => <div key={b} className="card flex h-24 items-center justify-center text-center text-[15px] font-medium">{b}</div>)}</div>
      <p className="mt-6 text-center text-sm text-ink/60">Not listed? CSV import works with any bank. <Link className="underline" href="/app/cash">Try cash matching</Link>.</p></section><CtaBand title="Match every transaction" /></>);
}
