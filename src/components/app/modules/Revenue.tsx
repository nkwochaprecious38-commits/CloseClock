"use client";
import { useMemo, useState } from "react";
import { Trash2, Download } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { supabaseBrowser } from "@/lib/supabase/client";
import { PageTitle, Panel, Empty, Spinner, useAsync, useToast, fmt } from "@/components/app/ui";
import { revenueSchedule } from "@/lib/calc";
import { toCsv, download } from "@/lib/csv";

type Contract = { id: string; customer: string; description: string | null; total_amount: number; start_date: string; months: number; schedule: { period: string; recognized: number; cumulative: number; deferred: number }[] };

export function RevenueModule() {
  const sb = supabaseBrowser(); const toast = useToast();
  const list = useAsync(async () => (await sb.from("cc_contracts").select("*").order("created_at", { ascending: false })).data as Contract[], []);
  const [f, setF] = useState({ customer: "", description: "", total: "", start: "", months: "12" });
  const preview = useMemo(() => { const t = Number(f.total), m = Number(f.months); return f.start && t > 0 && m >= 1 && m <= 120 && Number.isInteger(m) ? revenueSchedule(t, f.start, m) : null; }, [f]);
  const [sel, setSel] = useState<string | null>(null);
  const rollforward = useMemo(() => { const map = new Map<string, number>(); (list.data ?? []).forEach((c) => c.schedule.forEach((s) => map.set(s.period, (map.get(s.period) ?? 0) + s.recognized))); return [...map.entries()].sort().map(([period, recognized]) => ({ period, recognized: Math.round(recognized * 100) / 100 })); }, [list.data]);

  async function add(e: React.FormEvent) {
    e.preventDefault(); if (!preview) return toast.err("Enter a valid amount, start date and term (1–120 months).");
    const { error } = await sb.from("cc_contracts").insert({ customer: f.customer.trim(), description: f.description || null, total_amount: Number(f.total), start_date: f.start, months: Number(f.months), schedule: preview });
    if (error) return toast.err(error.message); setF({ customer: "", description: "", total: "", start: "", months: "12" }); list.reload(); toast.ok("Contract saved with schedule");
  }
  async function del(id: string) { await sb.from("cc_contracts").delete().eq("id", id); list.reload(); }
  const exp = (c: Contract) => download(`${c.customer}-schedule.csv`, toCsv([["period", "recognized", "cumulative", "deferred"], ...c.schedule.map((s) => [s.period, s.recognized, s.cumulative, s.deferred])]));
  const cur = list.data?.find((c) => c.id === sel);
  return (
    <>
      <PageTitle title="Revenue schedules" sub="Straight-line recognition from contract terms. Schedules are computed in whole cents and always sum exactly to the contract value." />
      {toast.node}
      <Panel title="New contract" className="mb-6">
        <form onSubmit={add} className="grid gap-3 md:grid-cols-6">
          <input className="input md:col-span-2" required placeholder="Customer" value={f.customer} onChange={(e) => setF({ ...f, customer: e.target.value })} aria-label="Customer" />
          <input className="input md:col-span-2" placeholder="Description" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} aria-label="Description" />
          <input className="input" required type="number" min="0.01" step="0.01" placeholder="Total $" value={f.total} onChange={(e) => setF({ ...f, total: e.target.value })} aria-label="Total amount" />
          <input className="input" required type="date" value={f.start} onChange={(e) => setF({ ...f, start: e.target.value })} aria-label="Start date" />
          <input className="input" required type="number" min="1" max="120" value={f.months} onChange={(e) => setF({ ...f, months: e.target.value })} aria-label="Months" />
          <button className="btn btn-dark md:col-span-2">Save contract</button>
        </form>
        {preview && <p className="mt-3 text-sm text-ink/60">Preview: {fmt(preview[0].recognized)} per month, first period {preview[0].period}, last {preview[preview.length - 1].period}.</p>}
      </Panel>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Contracts">{list.loading ? <Spinner /> : !list.data?.length ? <Empty>No contracts yet.</Empty> : <ul className="divide-y divide-ink/10 text-sm">{list.data.map((c) => <li key={c.id} className={`flex items-center gap-3 py-3 ${sel === c.id ? "bg-cream -mx-5 px-5" : ""}`}><button className="flex-1 text-left" onClick={() => setSel(c.id)}><div>{c.customer}</div><div className="text-xs text-ink/50">{fmt(Number(c.total_amount))} · {c.months} mo from {c.start_date}</div></button><button aria-label="Export" onClick={() => exp(c)} className="text-ink/40 hover:text-brand"><Download size={14} /></button><button aria-label="Delete contract" onClick={() => del(c.id)} className="text-ink/40 hover:text-red-600"><Trash2 size={14} /></button></li>)}</ul>}</Panel>
        <Panel title="Recognition by month (all contracts)">{rollforward.length ? <div className="h-64"><ResponsiveContainer><AreaChart data={rollforward}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="period" fontSize={11} /><YAxis fontSize={11} tickFormatter={(v) => `${Math.round(v / 1000)}k`} /><Tooltip formatter={(v: number) => fmt(v)} /><Area dataKey="recognized" stroke="#7036ff" fill="#7036ff33" /></AreaChart></ResponsiveContainer></div> : <Empty>Save a contract to see the roll-forward.</Empty>}</Panel>
      </div>
      {cur && <Panel title={`${cur.customer} — schedule`} className="mt-6"><div className="max-h-96 overflow-auto"><table className="w-full text-sm"><thead className="sticky top-0 bg-white text-left text-xs text-ink/50"><tr><th className="pb-2">Period</th><th className="pb-2 text-right">Recognized</th><th className="pb-2 text-right">Cumulative</th><th className="pb-2 text-right">Deferred</th></tr></thead><tbody>{cur.schedule.map((s) => <tr key={s.period} className="border-t border-ink/10"><td className="py-1.5">{s.period}</td><td className="text-right">{fmt(s.recognized)}</td><td className="text-right">{fmt(s.cumulative)}</td><td className="text-right">{fmt(s.deferred)}</td></tr>)}</tbody></table></div></Panel>}
    </>
  );
}
