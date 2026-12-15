import { PageHero } from "@/components/site/PageHero";
import { templates } from "@/content/resources";
import { Download } from "lucide-react";
export const metadata = { title: "Templates" };
export default function Page() {
  return (<><PageHero title="Templates">Free, practical CSV templates you can use in any spreadsheet or import straight into CloseClock.</PageHero>
    <section className="wrap pb-24"><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{templates.map((t) => (
      <div key={t.slug} className="card flex flex-col p-6"><h2 className="font-display text-2xl font-light uppercase leading-tight">{t.name}</h2><p className="mt-3 flex-1 text-[15px] text-ink/70">{t.desc}</p>
        <a href={`/api/templates/${t.slug}`} className="btn btn-dark mt-6 w-fit"><Download size={15} /> Download CSV</a></div>))}</div></section></>);
}
