import { templates } from "@/content/resources";
const esc = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const t = templates.find((x) => x.slug === slug);
  if (!t) return new Response("Not found", { status: 404 });
  const csv = [t.header, ...t.rows].map((r) => r.map(esc).join(",")).join("\n");
  return new Response(csv, { headers: { "content-type": "text/csv", "content-disposition": `attachment; filename="${t.slug}.csv"` } });
}
