import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, postBySlug } from "@/content/resources";
import { CtaBand } from "@/components/site/Sections";
export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const p = postBySlug((await params).slug); return p ? { title: p.title, description: p.excerpt } : {}; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = postBySlug((await params).slug); if (!p) notFound();
  return (<><article className="wrap py-16 md:py-24"><div className="mx-auto max-w-2xl"><Link href="/blog" className="text-sm text-ink/60 hover:text-brand">← Blog</Link><p className="eyebrow mt-8">{p.category}</p><h1 className="hd-1 mt-3" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>{p.title}</h1><p className="mt-4 text-sm text-ink/50">{p.date} · {p.read}</p><div className="mt-10 space-y-6 text-[17px] leading-relaxed">{p.body.map((t, i) => <p key={i}>{t}</p>)}</div></div></article><CtaBand title="Put it into practice" /></>);
}
