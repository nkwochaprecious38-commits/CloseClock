import { PageHero } from "@/components/site/PageHero";
import { jobs } from "@/content/resources";
import Link from "next/link";
export const metadata = { title: "Careers" };
export default function Page() {
  return (<><PageHero title="Join the team transforming finance work">We aim to be the best place for the best people to work. Remote-first, high-ownership, and deeply curious about accounting.</PageHero>
    <section className="wrap pb-24"><div className="mx-auto max-w-3xl divide-y divide-ink/10 rounded-main border border-ink/15">
      {jobs.map((j) => <Link key={j.title} href={`/contact?subject=${encodeURIComponent(j.title)}`} className="flex flex-col gap-1 px-6 py-5 hover:bg-cream sm:flex-row sm:items-center sm:justify-between"><span>{j.title}</span><span className="text-sm text-ink/60">{j.team} · {j.loc}</span></Link>)}
    </div></section></>);
}
