"use client";
import { useState } from "react";
import { Upload, Play, Save, Download } from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { PageTitle, Panel, Empty, Spinner, useAsync, useToast, fmt, Stat } from "@/components/app/ui";
import { parseCsv, toCsv, download } from "@/lib/csv";
import { matchCash, Txn } from "@/lib/calc";

type Res = ReturnType<typeof matchCash>;
type Run = { id: string; title: string; match_rate: number; bank_count: number; gl_count: number; matched: number; created_at: string };

function toTxns(rows: Record<string, string>[], p: string): Txn[] {
  return rows.map((r, i) => ({ id: `${p}${i + 1}`, date: (r.date ?? "").slice(0, 10), description: r.description ?? r.memo ?? r.vendor ?? "", amount: Number(String(r.amount ?? "").replace(/[$,]/g, "")) })).filter((t) => t.date && !Number.isNaN(t.amount));
}
export function CashModule() {
  const sb = supabaseBrowser(); const toast = useToast();
  const [bank, setBank] = useState<Txn[]>([]); const [gl, setGl] = useState<Txn[]>([]); const [win, setWin] = useState(3); const [title, setTitle] = useState("Operating account — Nov"); const [res, setRes] = useState<Res | null>(null);
  const runs = useAsync(async () => (await sb.from("cc_cash_runs").select("id,title,match_rate,bank_count,gl_count,matched,created_at").order("created_at", { ascending: false }).limit(8)).data as Run[], []);
  async function load(f: File, which: "bank" | "gl") {
    const t = toTxns(parseCsv(await f.text()), which === "bank" ? "B" : "G"); if (!t.length) return toast.err("No valid rows. Expected: date, description, amount.");
    which === "bank" ? setBank(t) : setGl(t); setRes(null); toast.ok(`Loaded ${t.length} ${which === "bank" ? "bank" : "GL"} lines`);
  }
  function run() { if (!bank.length || !gl.length) return toast.err("Upload both the bank statement and GL cash activity."); setRes(matchCash(bank, gl, win)); }
  async function save() {
    if (!res) return; const { error } = await sb.from("cc_cash_runs").insert({ title, date_window: win, bank_count: bank.length, gl_count: gl.length, matched: res.pairs.length, match_rate: res.matchRate, result: { pairs: res.pairs.map((p) => ({ bank: p.bank.id, gl: p.gl.id, rule: p.rule })), unmatchedBank: res.unmatchedBank, unmatchedGl: res.unmatchedGl } });
    if (error) return toast.err(error.message); runs.reload(); toast.ok("Run saved");
  }
  const sample = () => { setBank([{ id: "B1", date: "2026-11-03", description: "ACH CREDIT STRIPE", amount: 12480 }, { id: "B2", date: "2026-11-05", description: "CHECK 4412", amount: -8250 }, { id: "B3", date: "2026-11-09", description: "WIRE OUT 2291", amount: -3114.2 }, { id: "B4", date: "2026-11-10", description: "CARD AWS", amount: -1904.73 }]); setGl([{ id: "G1", date: "2026-11-03", description: "Stripe payout", amount: 12480 }, { id: "G2", date: "2026-11-04", description: "Office lease", amount: -8250 }, { id: "G3", date: "2026-11-10", description: "AWS", amount: -1904.73 }, { id: "G4", date: "2026-11-12", description: "Vendor 7781", amount: -410 }]); setRes(null); };
  const exp = () => res && download("cash-match.csv", toCsv([["status", "bank_date", "bank_description", "amount", "gl_date", "gl_description", "rule"], ...res.pairs.map((p) => ["matched", p.bank.date, p.bank.description, p.bank.amount, p.gl.date, p.gl.description, p.rule]), ...res.unmatchedBank.map((b) => ["unmatched bank", b.date, b.description, b.amount, "", "", ""]), ...res.unmatchedGl.map((g) => ["unmatched gl", "", "", g.amount, g.date, g.description, ""])]));
  const Up = ({ w, n }: { w: "bank" | "gl"; n: number }) => <label className="btn btn-outline cursor-pointer"><Upload size={14} />{w === "bank" ? "Bank statement CSV" : "GL cash CSV"}{n > 0 && <span className="rounded bg-brand/10 px-1.5 text-xs text-brand">{n}</span>}<input type="file" accept=".csv,text/csv" hidden onChange={(e) => e.target.files?.[0] && load(e.target.files[0], w)} /></label>;
  return (
    <>
      <PageTitle title="Cash matching" sub="Match bank lines to GL cash activity one-to-one by exact amount and a date window. Every match records the rule that made it." />
      {toast.node}
      <Panel className="mb-6"><div className="flex flex-wrap items-end gap-3">
        <div className="min-w-[14rem] flex-1"><label className="label">Run title</label><input className="input" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
        <div><label className="label">Date window (days)</label><input type="number" min={0} max={30} className="input w-28" value={win} onChange={(e) => setWin(Math.max(0, Math.min(30, Number(e.target.value))))} /></div>
        <Up w="bank" n={bank.length} /><Up w="gl" n={gl.length} />
        <button className="btn btn-brand" onClick={run}><Play size={14} />Match</button>
      </div><p className="mt-3 text-xs text-ink/50">Columns: date (YYYY-MM-DD), description, amount. <a className="underline" href="/api/templates/bank-reconciliation">Template</a> · <button className="underline" onClick={sample}>Use sample data</button></p></Panel>
      {res && (<>
        <div className="grid gap-4 sm:grid-cols-4"><Stat label="Match rate" value={`${res.matchRate}%`} /><Stat label="Matched" value={res.pairs.length} sub={`of ${bank.length} bank lines`} /><Stat label="Unmatched bank" value={res.unmatchedBank.length} /><Stat label="Unmatched GL" value={res.unmatchedGl.length} /></div>
        <div className="mt-4 flex gap-2"><button className="btn btn-dark" onClick={save}><Save size={14} />Save run</button><button className="btn btn-outline" onClick={exp}><Download size={14} />Export</button></div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Panel title="Matched"><ul className="divide-y divide-ink/10 text-sm">{res.pairs.map((p) => <li key={p.bank.id} className="py-2.5"><div className="flex justify-between"><span className="truncate">{p.bank.description}</span><span>{fmt(p.bank.amount)}</span></div><div className="text-xs text-ink/50">↔ {p.gl.description} · {p.rule}{p.dayDiff ? ` (${p.dayDiff}d apart)` : ""}</div></li>)}{!res.pairs.length && <li className="py-2 text-ink/50">No matches.</li>}</ul></Panel>
          <Panel title="Exceptions">
            <h3 className="text-xs uppercase text-ink/50">Bank lines without a GL match</h3><ul className="mb-5 mt-2 divide-y divide-ink/10 text-sm">{res.unmatchedBank.map((b) => { const s = res.suggestions.find((x) => x.bankId === b.id); return <li key={b.id} className="py-2"><div className="flex justify-between"><span>{b.date} · {b.description}</span><span>{fmt(b.amount)}</span></div>{s?.candidates.length ? <div className="text-xs text-ink/50">Closest GL candidates: {s.candidates.map((id) => { const g = gl.find((x) => x.id === id)!; return `${g.description} (${fmt(g.amount)})`; }).join("; ")}</div> : null}</li>; })}{!res.unmatchedBank.length && <li className="py-2 text-emerald-700">None</li>}</ul>
            <h3 className="text-xs uppercase text-ink/50">GL lines without a bank match</h3><ul className="mt-2 divide-y divide-ink/10 text-sm">{res.unmatchedGl.map((g) => <li key={g.id} className="flex justify-between py-2"><span>{g.date} · {g.description}</span><span>{fmt(g.amount)}</span></li>)}{!res.unmatchedGl.length && <li className="py-2 text-emerald-700">None</li>}</ul>
          </Panel></div></>)}
      {!res && <Empty>Upload both files (or use sample data) and press Match.</Empty>}
      <Panel title="Saved runs" className="mt-6">{runs.loading ? <Spinner /> : !runs.data?.length ? <p className="text-sm text-ink/50">No saved runs.</p> : <ul className="divide-y divide-ink/10 text-sm">{runs.data.map((r) => <li key={r.id} className="flex justify-between py-2.5"><span>{r.title}</span><span className="text-ink/50">{r.matched}/{r.bank_count} · {r.match_rate}% · {new Date(r.created_at).toLocaleDateString()}</span></li>)}</ul>}</Panel>
    </>
  );
}
