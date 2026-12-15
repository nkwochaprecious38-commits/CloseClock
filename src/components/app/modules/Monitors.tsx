"use client";
import { useState } from "react";
import { Trash2, Play, Upload } from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { PageTitle, Panel, Empty, Spinner, useAsync, useToast } from "@/components/app/ui";
import { parseCsv } from "@/lib/csv";
import { runMonitors, MonitorKind, MonRow, Finding } from "@/lib/calc";

type Rule = { id: string; name: string; kind: MonitorKind; params: Record<string, number>; enabled: boolean };
const KINDS: { kind: MonitorKind; label: string; hint: string; param?: { key: string; label: string; def: number } }[] = [
  { kind: "large_amount", label: "Large amount", hint: "Flag transactions at or above a dollar threshold", param: { key: "threshold", label: "Threshold ($)", def: 10000 } },
  { kind: "duplicate", label: "Possible duplicate", hint: "Same vendor, amount and date appearing more than once" },
  { kind: "round_amount", label: "Round amount", hint: "Whole-thousand amounts above a minimum", param: { key: "min", label: "Minimum ($)", def: 1000 } },
  { kind: "weekend", label: "Weekend posting", hint: "Transactions dated on a Saturday or Sunday" },
  { kind: "missing_memo", label: "Missing memo", hint: "Transactions with no description" },
];
type Run = { id: string; source_name: string; total_rows: number; findings: Finding[]; created_at: string };

export function MonitorsModule() {
  const sb = supabaseBrowser(); const toast = useToast();
  const rules = useAsync(async () => (await sb.from("cc_monitor_rules").select("*").order("created_at")).data as Rule[], []);
  const runs = useAsync(async () => (await sb.from("cc_monitor_runs").select("*").order("created_at", { ascending: false }).limit(8)).data as Run[], []);
  const [kind, setKind] = useState<MonitorKind>("large_amount"); const [val, setVal] = useState(10000);
  const [rows, setRows] = useState<MonRow[]>([]); const [src, setSrc] = useState(""); const [findings, setFindings] = useState<Finding[] | null>(null);
  const def = KINDS.find((k) => k.kind === kind)!;

  async function addRule(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await sb.from("cc_monitor_rules").insert({ name: def.label, kind, params: def.param ? { [def.param.key]: val } : {} });
    if (error) return toast.err(error.message); rules.reload(); toast.ok("Rule added");
  }
  async function toggle(r: Rule) { await sb.from("cc_monitor_rules").update({ enabled: !r.enabled }).eq("id", r.id); rules.reload(); }
  async function del(r: Rule) { await sb.from("cc_monitor_rules").delete().eq("id", r.id); rules.reload(); }
  async function load(f: File) {
    const data = parseCsv(await f.text());
    const parsed: MonRow[] = data.map((r, i) => ({ row: i + 1, date: (r.date ?? "").slice(0, 10), vendor: r.vendor ?? r.payee ?? r.description ?? "", amount: Number(String(r.amount ?? "").replace(/[$,]/g, "")), memo: r.memo ?? r.notes ?? "" })).filter((r) => r.date && !Number.isNaN(r.amount));
    if (!parsed.length) return toast.err("No valid rows. Expected: date, vendor, amount, memo."); setRows(parsed); setSrc(f.name); setFindings(null); toast.ok(`Loaded ${parsed.length} transactions`);
  }
  async function run() {
    const active = (rules.data ?? []).filter((r) => r.enabled); if (!active.length) return toast.err("Add and enable at least one rule."); if (!rows.length) return toast.err("Upload transactions first.");
    const f = runMonitors(rows, active); setFindings(f);
    const { error } = await sb.from("cc_monitor_runs").insert({ source_name: src || "manual", total_rows: rows.length, findings: f }); if (error) return toast.err(error.message); runs.reload(); toast.ok(`${f.length} findings`);
  }
  return (
    <>
      <PageTitle title="Transaction monitors" sub="Define rules, run them against a transaction export and review what needs attention." />
      {toast.node}
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Rules">
          <form onSubmit={addRule} className="mb-5 grid gap-2 sm:grid-cols-[2fr_1fr_auto]">
            <select className="input" value={kind} onChange={(e) => { const k = e.target.value as MonitorKind; setKind(k); setVal(KINDS.find((x) => x.kind === k)!.param?.def ?? 0); }} aria-label="Rule type">{KINDS.map((k) => <option key={k.kind} value={k.kind}>{k.label}</option>)}</select>
            {def.param ? <input type="number" className="input" value={val} onChange={(e) => setVal(Number(e.target.value))} aria-label={def.param.label} title={def.param.label} /> : <span />}
            <button className="btn btn-dark">Add rule</button>
          </form>
          <p className="-mt-2 mb-4 text-xs text-ink/50">{def.hint}</p>
          {rules.loading ? <Spinner /> : !rules.data?.length ? <Empty>No rules yet.</Empty> : <ul className="divide-y divide-ink/10">{rules.data.map((r) => <li key={r.id} className="flex items-center gap-3 py-2.5 text-sm"><input type="checkbox" checked={r.enabled} onChange={() => toggle(r)} aria-label={`Enable ${r.name}`} className="accent-[#7036ff]" /><span className="flex-1">{r.name}{Object.entries(r.params).map(([k, v]) => <span key={k} className="ml-2 text-xs text-ink/50">{k}: {v}</span>)}</span><button aria-label="Delete rule" onClick={() => del(r)} className="text-ink/40 hover:text-red-600"><Trash2 size={14} /></button></li>)}</ul>}
        </Panel>
        <Panel title="Run" actions={<label className="btn btn-outline h-8 cursor-pointer text-xs"><Upload size={13} />Upload CSV<input type="file" accept=".csv,text/csv" hidden onChange={(e) => e.target.files?.[0] && load(e.target.files[0])} /></label>}>
          <p className="text-sm text-ink/70">{rows.length ? <>Loaded <b>{rows.length}</b> transactions from {src}.</> : <>Upload transactions (date, vendor, amount, memo). <a className="underline" href="/api/templates/transaction-monitor-input">Template</a></>}</p>
          <button className="btn btn-brand mt-4" onClick={run}><Play size={14} />Run monitors</button>
        </Panel>
      </div>
      {findings && <Panel title={`Findings (${findings.length})`} className="mt-6">{!findings.length ? <p className="text-sm text-emerald-700">No issues found. 🎉</p> : <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="text-left text-xs text-ink/50"><tr><th className="pb-2">Row</th><th className="pb-2">Rule</th><th className="pb-2">Detail</th></tr></thead><tbody>{findings.map((f, i) => <tr key={i} className="border-t border-ink/10"><td className="py-2 pr-4">{f.row}</td><td className="pr-4"><span className="rounded bg-amber-50 px-2 py-0.5 text-xs text-amber-800">{f.rule}</span></td><td>{f.detail}</td></tr>)}</tbody></table></div>}</Panel>}
      <Panel title="Recent runs" className="mt-6">{!runs.data?.length ? <p className="text-sm text-ink/50">No runs yet.</p> : <ul className="divide-y divide-ink/10 text-sm">{runs.data.map((r) => <li key={r.id} className="flex justify-between py-2.5"><span>{r.source_name} · {r.total_rows} rows</span><span className="text-ink/50">{r.findings.length} findings · {new Date(r.created_at).toLocaleString()}</span></li>)}</ul>}</Panel>
    </>
  );
}
