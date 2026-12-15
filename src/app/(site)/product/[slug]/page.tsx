import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products, productBySlug } from "@/content/products";
import { ProductPage } from "@/components/site/ProductPage";

export function generateStaticParams() { return products.filter((p) => p.slug !== "financial-data-platform").map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = productBySlug((await params).slug); return p ? { title: p.name, description: p.intro } : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = productBySlug((await params).slug); if (!p) notFound();
  return <ProductPage p={p} />;
}
