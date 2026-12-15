import type { MetadataRoute } from "next";
import { products, solutions, compares } from "@/content/products";
import { posts } from "@/content/resources";
import { cases } from "@/content/customers";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const paths = ["/", "/pricing", "/customer-stories", "/about", "/careers", "/partners", "/integrations", "/bank-integrations", "/templates", "/blog", "/accounting-glossary", "/accounting-careers-board", "/podcast", "/newsletter", "/finance-engineer-newsletter", "/finance-engineer-course", "/finance-engineer-cup", "/claude-skills-library", "/schedule-demo", "/contact", "/financial-data-platform", "/partner-advisory-board-page", "/legal/terms", "/legal/privacy-policy",
    ...products.filter((p) => p.slug !== "financial-data-platform").map((p) => `/product/${p.slug}`), ...solutions.map((s) => `/solutions/${s.slug}`), ...compares.map((c) => `/compare/${c.slug}`), ...posts.map((p) => `/blog/${p.slug}`), ...cases.map((c) => `/cases/${c.slug}`),
    "/ebooks/mastering-the-month-end-close", "/ebooks/ai-mandate-playbook", "/ebooks/the-closeclock-times"];
  return paths.map((p) => ({ url: base + p }));
}
