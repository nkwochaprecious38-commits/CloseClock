"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function HeroEmailForm({ source = "hero" }: { source?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  return (
    <form className="mx-auto flex w-full max-w-[26rem] overflow-hidden rounded-main bg-white p-1" onSubmit={(e) => { e.preventDefault(); router.push(`/schedule-demo?email=${encodeURIComponent(email)}&source=${source}`); }}>
      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your work email" aria-label="Work email" className="min-w-0 flex-1 bg-transparent px-3 text-sm text-ink outline-none placeholder:text-ink/50" />
      <button className="btn btn-dark h-10">Schedule a demo</button>
    </form>
  );
}

export function DemoForm({ initialEmail = "", source = "demo-page", kind = "demo" }: { initialEmail?: string; source?: string; kind?: "demo" | "contact" | "partner" | "download" }) {
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("loading");
    const f = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const extras = ["gl", "product", "team"].filter((k) => f[k]).map((k) => `${k}: ${f[k]}`).join(" | ");
    if (extras) f.message = `[${extras}] ${f.message || ""}`;
    delete f.gl; delete f.product; delete f.team;
    try {
      const r = await fetch("/api/demo", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...f, source: `${kind}:${source}` }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Something went wrong");
      setState("ok");
    } catch (err) { setState("error"); setMsg((err as Error).message); }
  }
  if (state === "ok") return <div className="rounded-main border border-brand/30 bg-brand/5 p-6 text-[15px]"><b>Thank you! Your submission has been received.</b><p className="mt-1 text-ink/70">We'll be in touch within one business day.</p></div>;
  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" required className="input" autoComplete="name" /></div>
        <div><label className="label" htmlFor="company">Company</label><input id="company" name="company" required className="input" autoComplete="organization" /></div>
      </div>
      <div><label className="label" htmlFor="email">Work email</label><input id="email" type="email" name="email" required defaultValue={initialEmail} className="input" autoComplete="email" /></div>
      {kind === "demo" && (
        <div className="grid gap-4 sm:grid-cols-3">
          <div><label className="label" htmlFor="gl">General ledger</label><select id="gl" name="gl" className="input"><option value="">Select</option>{["NetSuite","QuickBooks","Xero","Sage Intacct","Microsoft Dynamics","SAP","Workday","Oracle Fusion","Other"].map((o) => <option key={o}>{o}</option>)}</select></div>
          <div><label className="label" htmlFor="product">Interested in</label><select id="product" name="product" className="input"><option value="">Select</option>{["Close Management","Cash Management","Billing & Revenue","ERP Replacement"].map((o) => <option key={o}>{o}</option>)}</select></div>
          <div><label className="label" htmlFor="team">Accounting team size</label><select id="team" name="team" className="input"><option value="">Select</option>{["1-2","3-6","7-12","13-20","21-30","31-45","46+"].map((o) => <option key={o}>{o}</option>)}</select></div>
        </div>
      )}
      <div><label className="label" htmlFor="message">{kind === "demo" ? "What would you like to solve? (optional)" : "How can we help?"}</label><textarea id="message" name="message" rows={4} className="input" required={kind !== "demo"} /></div>
      <button disabled={state === "loading"} className="btn btn-dark btn-lg w-full sm:w-auto">{state === "loading" ? "Sending…" : kind === "demo" ? "Schedule a demo" : "Send"}</button>
      {state === "error" && <p role="alert" className="text-sm text-red-600">Oops! {msg}</p>}
    </form>
  );
}

export function NewsletterForm({ label = "Subscribe" }: { label?: string }) {
  const [state, setState] = useState<"idle" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email"));
    const r = await fetch("/api/newsletter", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email }) });
    const j = await r.json(); if (r.ok) setState("ok"); else { setState("error"); setMsg(j.error); }
  }
  if (state === "ok") return <p className="text-[15px]">You're subscribed. Check your inbox soon.</p>;
  return (
    <form onSubmit={submit} className="flex max-w-md gap-2">
      <input name="email" type="email" required placeholder="you@company.com" aria-label="Email" className="input" />
      <button className="btn btn-dark">{label}</button>
      {state === "error" && <span className="self-center text-sm text-red-600">{msg}</span>}
    </form>
  );
}
