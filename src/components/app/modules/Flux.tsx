"use client";
import { Fragment, useMemo, useState } from "react";
import { Sparkles, Download, Save, Upload } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from "recharts";
import { supabaseBrowser } from "@/lib/supabase/client";
import { PageTitle, Panel, Empty, Spinner, useAsync, useToast, fmt } from "@/components/app/ui";
import { computeFlux, FluxRow } from "@/lib/calc";
import { parseCsv, toCsv, download } from "@/lib/csv";

type Saved = { id: string; title: string; created_at: string; rows: (FluxRow & { commentary?: string })[]; threshold_pct: number; threshold_abs: number };

export function FluxModule() {
  const sb = supabaseBrowser(); const toast = useToast();
  const [title, setTitle] = useState("Flux — Oct vs Nov"); const [pct, setPct] = useState(10); const [abs, setAbs] = useState(5000);
  const [raw, setRaw] = useState<{ account: string; prior: number; current: number }[]>([]);
  const [commentary, setCommentary] = useState<Record<string, string>>({}); const [busy, setBusy] = useState(false);
  const saved = useAsync(async () => (await sb.from("cc_flux_reports").select("*").order("created_at", { ascending: false }).limit(10)).data as Saved[], []);
  const rows = useMemo(() => computeFlux(raw, pct, abs), [raw, pct, abs]);
  const flagged = rows.filter((r) => r.flagged);

  async function load(file: File) {
    const data = parseCsv(await file.text());
    const parsed = data.map((r) => ({ account: r.account ?? r.name ?? "", prior: Number(String(r.prior ?? r.prior_balance ?? "").replace(/[$,]/g, "")), current: Number(String(r.current ?? r.current_balance ?? "").replace(/[$,]/g, "")) })).filter((r) => r.account && !Number.isNaN(r.prior) && !Number.isNaN(r.current));
    if (!parsed.length) return toast.err("No valid rows. Expected columns: account, prior, current.");
    setRaw(parsed); setCommentary({}); toast.ok(`Loaded ${parsed.length} accounts`);
  }
  async function draft() {
    if (!flagged.length) return toast.err("No flagged accounts to explain.");
    setBusy(true);
    try {
      const items = flagged.slice(0, 15).map((r) => ({ account: r.account, prior: r.prior, current: r.current, delta: r.delta, pct: r.pct }));
      const res = await fetch("/api/ai/flux", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ title, items }) });
      const j = await res.json(); if (!res.ok) throw new Error(j.error || "AI request failed");
      setCommentary((c) => ({ ...c, ...Object.fromEntries(j.commentary.map((x: { account: string; explanation: string }) => [x.account, x.explanation])) }));
      toast.ok(`Drafted ${j.commentary.length} explanations · ${j.remaining} credits left`);
    } catch (e) { toast.err((e as Error).message); } finally { setBusy(false); }
  }
  async function save() {
    if (!rows.length) return;
    const { error } = await sb.from("cc_flux_reports").insert({ title, threshold_pct: pct, threshold_abs: abs, rows: rows.map((r) => ({ ...r, commentary: commentary[r.account] ?? "" })) });
    if (error) return toast.err(error.message); saved.reload(); toast.ok("Report saved");
  }
  const exportCsv = () => download("flux.csv", toCsv([["account", "prior", "current", "delta", "pct", "flagged", "commentary"], ...rows.map((r) => [r.account, r.prior, r.current, r.delta, r.pct ?? "", r.flagged ? "yes" : "no", commentary[r.account] ?? ""])]));
  const chart = [...rows].sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta)).slice(0, 8).map((r) => ({ name: r.account.length > 14 ? r.account.slice(0, 13) + "…" : r.account, delta: r.delta }));

  return (
    <>
      <PageTitle title="Flux analysis" sub="Load two periods of balances, flag variances with deterministic thresholds, then draft commentary with AI." />
      {toast.node}
      <Panel className="mb-6">
        <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr_auto]">
          <div><label className="label">Report title</label><input className="input" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
          <div><label className="label">% threshold</label><input type="number" min={0} className="input" value={pct} onChange={(e) => setPct(Number(e.target.value))} /></div>
          <div><label className="label">$ threshold</label><input type="number" min={0} className="input" value={abs} onChange={(e) => setAbs(Number(e.target.value))} /></div>
          <div className="flex items-end"><label className="btn btn-dark cursor-pointer"><Upload size={14} />Upload CSV<input type="file" accept=".csv,text/csv" hidden onChange={(e) => e.target.files?.[0] && load(e.target.files[0])} /></label></div>
        </div>
        <p className="mt-3 text-xs text-ink/50">Columns: account, prior, current. An account is flagged only when it exceeds <b>both</b> thresholds. <a className="underline" href="/api/templates/flux-analysis">Download template</a>.
          {" "}<button className="underline" onClick={() => { setRaw([{ account: "Revenue", prior: 512000, current: 566400 }, { account: "Marketing", prior: 271000, current: 355200 }, { account: "Software", prior: 36000, current: 52800 }, { account: "Payroll", prior: 398000, current: 402000 }]); setCommentary({}); }}>Use sample data</button></p>
      </Panel>

      {rows.length === 0 ? <Empty>Upload a CSV or use sample data to begin.</Empty> : (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <Panel title={`Variances (${flagged.length} flagged of ${rows.length})`} actions={<div className="flex gap-2"><button className="btn btn-outline h-8 text-xs" onClick={exportCsv}><Download size={13} />CSV</button><button className="btn btn-outline h-8 text-xs" onClick={save}><Save size={13} />Save</button><button disabled={busy || !flagged.length} className="btn btn-brand h-8 text-xs" onClick={draft}>{busy ? <Spinner /> : <Sparkles size={13} />}Draft with AI</button></div>}>
              <div className="overflow-x-auto"><table className="w-full min-w-[34rem] text-sm"><thead className="text-left text-xs text-ink/50"><tr><th className="pb-2">Account</th><th className="pb-2 text-right">Prior</th><th className="pb-2 text-right">Current</th><th className="pb-2 text-right">Δ</th><th className="pb-2 text-right">%</th></tr></thead>
                <tbody>{rows.map((r) => (<Fragment key={r.account}>
                  <tr className={`border-t border-ink/10 ${r.flagged ? "bg-amber-50/60" : ""}`}><td className="py-2">{r.account}{r.flagged && <span className="ml-2 rounded bg-amber-100 px-1.5 text-[10px] text-amber-800">flagged</span>}</td><td className="text-right">{fmt(r.prior)}</td><td className="text-right">{fmt(r.current)}</td><td className="text-right">{fmt(r.delta)}</td><td className="text-right">{r.pct == null ? "new" : `${r.pct}%`}</td></tr>
                  {r.flagged && <tr><td colSpan={5} className="pb-3"><textarea className="input text-sm" rows={2} placeholder="Commentary (draft with AI or write your own)" value={commentary[r.account] ?? ""} onChange={(e) => setCommentary({ ...commentary, [r.account]: e.target.value })} aria-label={`Commentary for ${r.account}`} /></td></tr>}
                </Fragment>))}</tbody></table></div>
            </Panel>
            <Panel title="Largest movements"><div className="h-64"><ResponsiveContainer><BarChart data={chart} layout="vertical" margin={{ left: 10 }}><CartesianGrid strokeDasharray="3 3" horizontal={false} /><XAxis type="number" tickFormatter={(v) => `${Math.round(v / 1000)}k`} fontSize={11} /><YAxis type="category" dataKey="name" width={90} fontSize={11} /><Tooltip formatter={(v: number) => fmt(v)} /><Bar dataKey="delta" radius={2}>{chart.map((c, i) => <Cell key={i} fill={c.delta >= 0 ? "#7036ff" : "#fd742f"} />)}</Bar></BarChart></ResponsiveContainer></div></Panel>
          </div>
        </div>)}

      <Panel title="Saved reports" className="mt-6">{saved.loading ? <Spinner /> : !saved.data?.length ? <p className="text-sm text-ink/50">Nothing saved yet.</p> : <ul className="divide-y divide-ink/10 text-sm">{saved.data.map((s) => <li key={s.id} className="flex items-center justify-between py-2.5"><button className="text-left hover:text-brand" onClick={() => { setTitle(s.title); setPct(s.threshold_pct); setAbs(s.threshold_abs); setRaw(s.rows.map((r) => ({ account: r.account, prior: r.prior, current: r.current }))); setCommentary(Object.fromEntries(s.rows.filter((r) => r.commentary).map((r) => [r.account, r.commentary!]))); }}>{s.title}</button><span className="text-ink/50">{new Date(s.created_at).toLocaleDateString()} · {s.rows.filter((r) => r.flagged).length} flagged</span></li>)}</ul>}</Panel>
    </>
  );
}
