"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Lock } from "lucide-react";

export function PageTitle({ title, sub, actions }: { title: string; sub?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div><h1 className="font-display text-3xl font-light uppercase md:text-4xl">{title}</h1>{sub && <p className="mt-2 max-w-2xl text-[15px] text-ink/60">{sub}</p>}</div>
      {actions}
    </div>
  );
}
export function Panel({ title, children, actions, className = "" }: { title?: string; children: React.ReactNode; actions?: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-main border border-ink/10 bg-white ${className}`}>
      {(title || actions) && <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3"><h2 className="text-[15px] font-medium">{title}</h2>{actions}</div>}
      <div className="p-5">{children}</div>
    </section>
  );
}
export function Stat({ label, value, sub }: { label: string; value: React.ReactNode; sub?: string }) {
  return <div className="rounded-main border border-ink/10 bg-white p-5"><div className="text-sm text-ink/60">{label}</div><div className="mt-2 font-display text-4xl font-light">{value}</div>{sub && <div className="mt-1 text-xs text-ink/50">{sub}</div>}</div>;
}
export function Empty({ children }: { children: React.ReactNode }) { return <div className="rounded-main border border-dashed border-ink/20 px-6 py-10 text-center text-sm text-ink/60">{children}</div>; }
export function Spinner() { return <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-ink/20 border-t-brand" aria-label="Loading" />; }

export function Locked({ module }: { module: string }) {
  return (
    <div className="mx-auto mt-16 max-w-md rounded-main border border-ink/10 bg-cream p-10 text-center">
      <Lock className="mx-auto text-brand" />
      <h2 className="mt-4 font-display text-2xl font-light uppercase">{module} is not in your plan</h2>
      <p className="mt-2 text-sm text-ink/60">Add the module that includes it to unlock this workspace.</p>
      <Link href="/app/billing" className="btn btn-brand mt-6">View plans</Link>
    </div>
  );
}

export type Toast = { id: number; kind: "ok" | "err"; text: string };
export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = (kind: Toast["kind"], text: string) => { const id = Date.now() + Math.random(); setToasts((t) => [...t, { id, kind, text }]); setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000); };
  const node = (
    <div className="fixed bottom-5 right-5 z-[60] space-y-2" role="status" aria-live="polite">
      {toasts.map((t) => <div key={t.id} className={`rounded-main px-4 py-3 text-sm text-white shadow-lg ${t.kind === "ok" ? "bg-ink" : "bg-red-600"}`}>{t.text}</div>)}
    </div>
  );
  return { ok: (m: string) => push("ok", m), err: (m: string) => push("err", m), node };
}
export function useAsync<T>(fn: () => Promise<T>, deps: unknown[]) {
  const [data, setData] = useState<T | null>(null); const [loading, setLoading] = useState(true); const [tick, setTick] = useState(0);
  useEffect(() => { let on = true; setLoading(true); fn().then((d) => on && (setData(d), setLoading(false))).catch(() => on && setLoading(false)); return () => { on = false; }; /* eslint-disable-next-line */ }, [...deps, tick]);
  return { data, loading, reload: () => setTick((t) => t + 1) };
}
export const fmt = (n: number | null | undefined) => n == null ? "—" : new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
export const statusPill: Record<string, string> = { todo: "bg-ink/5 text-ink/70", in_progress: "bg-blue-50 text-blue-700", review: "bg-amber-50 text-amber-700", done: "bg-emerald-50 text-emerald-700", blocked: "bg-red-50 text-red-700", open: "bg-ink/5 text-ink/70", reconciled: "bg-emerald-50 text-emerald-700" };
