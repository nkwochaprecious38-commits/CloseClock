import { PageHero } from "@/components/site/PageHero";
import { careersBoard } from "@/content/resources";
import Link from "next/link";
export const metadata = { title: "Accounting Careers Board" };
export default function Page() {
  return (<><PageHero title="Accounting careers board">Roles at modern finance teams. (Sample listings shown for illustration; employers can submit roles below.)</PageHero>
    <section className="wrap pb-24"><div className="mx-auto max-w-3xl divide-y divide-ink/10 rounded-main border border-ink/15">{careersBoard.map((j) => <div key={j.title} className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"><div><div>{j.title}</div><div className="text-sm text-ink/60">{j.company}</div></div><div className="text-sm text-ink/60">{j.loc} · {j.level}</div></div>)}</div>
      <p className="mt-8 text-center"><Link href="/contact?subject=Post%20a%20role" className="btn btn-dark">Post a role</Link></p></section></>);
}
