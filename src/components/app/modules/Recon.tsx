"use client";
import { useState } from "react";
import { Plus, Trash2, Paperclip } from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { PageTitle, Panel, Empty, Spinner, useAsync, useToast, fmt, statusPill } from "@/components/app/ui";
import { reconVariance } from "@/lib/calc";

type Rec = { id: string; account: string; gl_balance: number; support_balance: number; status: string; preparer: string | null; notes: string | null };
type Item = { id: string; recon_id: string; description: string; amount: number; side: "gl" | "support" };

export function ReconModule() {
  const sb = supabaseBrowser(); const toast = useToast();
  const recs = useAsync(async () => (await sb.from("cc_reconciliations").select("*").order("created_at", { ascending: false })).data as Rec[], []);
  const items = useAsync(async () => (await sb.from("cc_recon_items").select("*")).data as Item[], []);
  const [f, setF] = useState({ account: "", gl: "", support: "", preparer: "" });
  const [sel, setSel] = useState<string | null>(null);
  const [it, setIt] = useState({ description: "", amount: "", side: "support" as "gl" | "support" });
  const cur = recs.data?.find((r) => r.id === sel) ?? null;
  const curItems = (items.data ?? []).filter((i) => i.recon_id === cur?.id);
  const v = cur ? reconVariance(Number(cur.gl_balance), Number(cur.support_balance), curItems.map((i) => ({ amount: Number(i.amount), side: i.side }))) : null;

  async function add(e: React.FormEvent) {
    e.preventDefault();
    const { data, error } = await sb.from("cc_reconciliations").insert({ account: f.account.trim(), gl_balance: Number(f.gl || 0), support_balance: Number(f.support || 0), preparer: f.preparer || null }).select().single();
    if (error) return toast.err(error.message); setF({ account: "", gl: "", support: "", preparer: "" }); setSel(data.id); recs.reload(); toast.ok("Reconciliation created");
  }
  async function addItem(e: React.FormEvent) {
    e.preventDefault(); if (!cur) return; const amt = Number(it.amount); if (!it.description.trim() || Number.isNaN(amt)) return toast.err("Enter a description and a numeric amount");
    const { error } = await sb.from("cc_recon_items").insert({ recon_id: cur.id, description: it.description.trim(), amount: amt, side: it.side }); if (error) return toast.err(error.message);
    setIt({ ...it, description: "", amount: "" }); items.reload();
  }
  async function delItem(id: string) { await sb.from("cc_recon_items").delete().eq("id", id); items.reload(); }
  async function certify() {
    if (!cur || !v) return; if (!v.reconciled) return toast.err(`Cannot certify: unexplained variance of ${fmt(v.variance)}`);
    const { error } = await sb.from("cc_reconciliations").update({ status: "reconciled" }).eq("id", cur.id); if (error) return toast.err(error.message); recs.reload(); toast.ok("Account certified as reconciled");
  }
  async function reopen() { if (!cur) return; await sb.from("cc_reconciliations").update({ status: "open" }).eq("id", cur.id); recs.reload(); }
  async function delRec(id: string) { await sb.from("cc_reconciliations").delete().eq("id", id); if (sel === id) setSel(null); recs.reload(); items.reload(); }
  async function upload(file: File) {
    if (!cur) return; if (file.size > 10 * 1024 * 1024) return toast.err("Files must be under 10 MB");
    const { data: { user } } = await sb.auth.getUser(); if (!user) return;
    const path = `${user.id}/recon/${cur.id}/${Date.now()}-${file.name.replace(/[^\w.\-]/g, "_")}`;
    const up = await sb.storage.from("cc_documents").upload(path, file); if (up.error) return toast.err(up.error.message);
    const { error } = await sb.from("cc_attachments").insert({ entity: "recon", entity_id: cur.id, path, name: file.name, size: file.size }); error ? toast.err(error.message) : toast.ok("Support attached");
  }

  return (
    <>
      <PageTitle title="Account reconciliation" sub="Tie the GL balance to supporting balances, document reconciling items and certify the account." />
      {toast.node}
      <Panel title="Add an account" className="mb-6">
        <form onSubmit={add} className="grid gap-3 md:grid-cols-[2fr_1fr_1fr_1fr_auto]">
          <input className="input" required placeholder="Account (e.g. 1010 Operating Cash)" value={f.account} onChange={(e) => setF({ ...f, account: e.target.value })} aria-label="Account" />
          <input className="input" required type="number" step="0.01" placeholder="GL balance" value={f.gl} onChange={(e) => setF({ ...f, gl: e.target.value })} aria-label="GL balance" />
          <input className="input" required type="number" step="0.01" placeholder="Support balance" value={f.support} onChange={(e) => setF({ ...f, support: e.target.value })} aria-label="Support balance" />
          <input className="input" placeholder="Preparer" value={f.preparer} onChange={(e) => setF({ ...f, preparer: e.target.value })} aria-label="Preparer" />
          <button className="btn btn-dark"><Plus size={15} />Add</button>
        </form>
      </Panel>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Panel title="Accounts">
          {recs.loading ? <Spinner /> : !recs.data?.length ? <Empty>No accounts yet.</Empty> : (
            <ul className="divide-y divide-ink/10">{recs.data.map((r) => {
              const vv = reconVariance(Number(r.gl_balance), Number(r.support_balance), (items.data ?? []).filter((i) => i.recon_id === r.id).map((i) => ({ amount: Number(i.amount), side: i.side })));
              return (
                <li key={r.id} className={`flex items-center gap-3 py-3 ${sel === r.id ? "bg-cream -mx-5 px-5" : ""}`}>
                  <button className="min-w-0 flex-1 text-left" onClick={() => setSel(r.id)}><div className="truncate text-[15px]">{r.account}</div><div className="text-xs text-ink/50">Variance {fmt(vv.variance)}{r.preparer ? ` · ${r.preparer}` : ""}</div></button>
                  <span className={`rounded px-2 py-0.5 text-xs ${statusPill[r.status] ?? statusPill.open}`}>{r.status}</span>
                  <button aria-label="Delete" onClick={() => delRec(r.id)} className="text-ink/40 hover:text-red-600"><Trash2 size={15} /></button>
                </li>);
            })}</ul>)}
        </Panel>
        <Panel title={cur ? cur.account : "Reconciliation detail"}>
          {!cur || !v ? <Empty>Select an account to see its reconciliation.</Empty> : (<>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-ink/60">Balance per GL</dt><dd>{fmt(Number(cur.gl_balance))}</dd></div>
              <div className="flex justify-between"><dt className="text-ink/60">Balance per support</dt><dd>{fmt(Number(cur.support_balance))}</dd></div>
              {curItems.map((i) => <div key={i.id} className="flex items-center justify-between rounded bg-cream px-3 py-2"><span>{i.description} <span className="text-xs text-ink/50">({i.side === "gl" ? "adjusts GL" : "adjusts support"})</span></span><span className="flex items-center gap-3">{fmt(Number(i.amount))}<button aria-label="Remove item" onClick={() => delItem(i.id)} className="text-ink/40 hover:text-red-600"><Trash2 size={13} /></button></span></div>)}
              <div className="flex justify-between border-t border-ink/10 pt-2"><dt className="text-ink/60">Adjusted GL / support</dt><dd>{fmt(v.adjustedGl)} / {fmt(v.adjustedSupport)}</dd></div>
              <div className={`flex justify-between rounded px-3 py-2 font-medium ${v.reconciled ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}><dt>Unexplained variance</dt><dd>{fmt(v.variance)}</dd></div>
            </dl>
            <form onSubmit={addItem} className="mt-5 grid gap-2 sm:grid-cols-[2fr_1fr_1fr_auto]">
              <input className="input" placeholder="Reconciling item" value={it.description} onChange={(e) => setIt({ ...it, description: e.target.value })} aria-label="Item description" />
              <input className="input" type="number" step="0.01" placeholder="Amount (±)" value={it.amount} onChange={(e) => setIt({ ...it, amount: e.target.value })} aria-label="Item amount" />
              <select className="input" value={it.side} onChange={(e) => setIt({ ...it, side: e.target.value as "gl" | "support" })} aria-label="Side"><option value="support">Adjust support</option><option value="gl">Adjust GL</option></select>
              <button className="btn btn-outline">Add</button>
            </form>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {cur.status === "reconciled" ? <button className="btn btn-outline" onClick={reopen}>Reopen</button> : <button className="btn btn-brand" onClick={certify}>Certify reconciled</button>}
              <label className="btn btn-outline cursor-pointer"><Paperclip size={14} />Attach support<input type="file" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} /></label>
            </div>
          </>)}
        </Panel>
      </div>
    </>
  );
}
