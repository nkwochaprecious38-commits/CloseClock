import { DemoForm } from "@/components/site/DemoForm";
import { quotes } from "@/content/customers";
export const metadata = { title: "Schedule a demo" };
export default async function Page({ searchParams }: { searchParams: Promise<{ email?: string; source?: string }> }) {
  const sp = await searchParams;
  return (
    <section className="wrap grid gap-12 py-16 md:grid-cols-2 md:py-24">
      <div>
        <h1 className="hd-1" style={{ fontSize: "clamp(2.25rem,4vw,3.25rem)" }}>See CloseClock in action</h1>
        <p className="lead mt-6 max-w-md text-[15px]">We'll talk through your current finance challenges and then dive into the areas of CloseClock that are most relevant to your team.</p>
        <div className="mt-12 space-y-8">
          {quotes.slice(0, 3).map((q) => <figure key={q.name} className="border-l-2 border-brand pl-5"><blockquote className="text-[15px]">{q.quote}</blockquote><figcaption className="mt-2 text-sm text-ink/60">{q.name}, {q.role} at {q.company}</figcaption></figure>)}
        </div>
        <p className="mt-6 text-xs text-ink/40">Sample customer quotes shown for illustration.</p>
      </div>
      <div className="card p-6 md:p-9 self-start"><DemoForm initialEmail={sp.email} source={sp.source || "demo-page"} /></div>
    </section>
  );
}
