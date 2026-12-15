import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { posts } from "@/content/resources";
import { NewsletterForm } from "@/components/site/DemoForm";
export const metadata = { title: "Blog" };
export default async function Page({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const cat = (await searchParams).category; const list = cat ? posts.filter((p) => p.category === cat) : posts;
  const cats = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  return (<><PageHero title={cat ? cat : "Blog"}>Ideas on closing faster, working with AI and running a modern finance team.</PageHero>
    <section className="wrap pb-10"><div className="mb-8 flex flex-wrap gap-2">{cats.map((c) => <Link key={c} href={c === "All" ? "/blog" : `/blog?category=${encodeURIComponent(c)}`} className={`rounded-full border px-3 py-1 text-sm ${(cat || "All") === c ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-ink"}`}>{c}</Link>)}</div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{list.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="card group flex flex-col p-6 hover:border-brand/40"><span className="text-xs text-brand">{p.category}</span><h2 className="mt-3 flex-1 font-display text-2xl font-light leading-tight">{p.title}</h2><p className="mt-4 text-sm text-ink/60">{p.excerpt}</p><span className="mt-5 text-xs text-ink/50">{p.date} · {p.read}</span></Link>)}</div></section>
    <section className="wrap pb-24"><div className="rounded-sm bg-cream p-8 md:p-14"><h2 className="hd-2">Get new posts by email</h2><div className="mt-6"><NewsletterForm /></div></div></section></>);
}
