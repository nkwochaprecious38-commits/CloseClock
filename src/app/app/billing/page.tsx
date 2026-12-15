import { redirect } from "next/navigation";
import { getAccess } from "@/lib/access";
import { plans } from "@/content/plans";
import { PageTitle, Panel } from "@/components/app/ui";
import { BuyButton } from "@/components/app/BuyButton";
import { Check } from "lucide-react";

export default async function Page({ searchParams }: { searchParams: Promise<{ plan?: string; success?: string }> }) {
  const a = await getAccess(); if (!a) redirect("/login"); const sp = await searchParams;
  const { data: ents } = await a.sb.from("cc_entitlements").select("plan,status,current_period_end");
  return (
    <>
      <PageTitle title="Billing" sub="Plans are activated only after Stripe confirms payment to our server. A redirect alone never unlocks a module." />
      {sp.success && <p className="mb-6 rounded bg-emerald-50 px-4 py-3 text-sm text-emerald-800">Thanks! Stripe is confirming your payment. Your module unlocks automatically within a minute. Refresh this page to check.</p>}
      <div className="grid gap-5 md:grid-cols-3">
        {plans.map((p) => {
          const e = ents?.find((x) => x.plan === p.id); const active = a.activePlans.includes(p.id);
          return (
            <div key={p.id} className={`flex flex-col rounded-main border bg-white p-6 ${sp.plan === p.id ? "border-brand shadow-[0_0_0_3px_rgba(112,54,255,.15)]" : "border-ink/10"}`}>
              <h2 className="font-display text-2xl font-light uppercase leading-tight">{p.name}</h2>
              <div className="mt-3"><span className="font-display text-4xl font-light">${p.price}</span><span className="text-sm text-ink/60"> / month</span></div>
              <ul className="mt-5 flex-1 space-y-3 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-brand" strokeWidth={3} />{f}</li>)}</ul>
              <div className="mt-6">{active ? <div className="rounded bg-emerald-50 px-3 py-2 text-center text-sm text-emerald-800">Active{e?.current_period_end ? ` · renews/ends ${new Date(e.current_period_end).toLocaleDateString()}` : ""}</div> : <BuyButton link={p.link} userId={a.user.id} email={a.user.email ?? ""} label={`Buy ${p.name.split(" ")[0]} — $${p.price}/mo`} />}</div>
            </div>);
        })}
      </div>
      <Panel title="How billing works" className="mt-8"><ul className="list-disc space-y-2 pl-5 text-sm text-ink/70"><li>Checkout is handled by Stripe. We never see your card details.</li><li>After payment, Stripe notifies our server through a signed webhook, which activates the module on your account.</li><li>Need help or a plan change? <a className="underline" href="/contact?subject=Billing">Contact us</a>.</li></ul></Panel>
    </>
  );
}
