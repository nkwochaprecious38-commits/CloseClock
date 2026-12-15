import { PageHero } from "@/components/site/PageHero";
import { NewsletterForm } from "@/components/site/DemoForm";
export const metadata = { title: "Finance Engineer Course" };
export default function Page() {
  return (<><PageHero eyebrow="Course · CPE" title="Finance engineer course">A hands-on course on applying code and AI to accounting workflows. Join the waitlist for the next cohort.</PageHero>
    <section className="wrap pb-24"><div className="mx-auto grid max-w-3xl gap-4 md:grid-cols-3">{["Data modeling for accountants", "Automating reconciliations", "Agents and controls"].map((m, i) => <div key={m} className="card p-6"><div className="font-display text-3xl text-brand">0{i + 1}</div><p className="mt-3">{m}</p></div>)}</div><div className="mx-auto mt-12 max-w-md"><NewsletterForm label="Join waitlist" /></div></section></>);
}
