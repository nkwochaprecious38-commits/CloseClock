"use client";
import { useState } from "react";
import { Plus, Trash2, Paperclip, MessageSquare, Upload, X } from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { PageTitle, Panel, Empty, Spinner, useAsync, useToast, statusPill } from "@/components/app/ui";
import { parseCsv } from "@/lib/csv";

type Period = { id: string; name: string; period_end: string | null; status: string };
type Task = { id: string; period_id: string; title: string; category: string; assignee: string | null; due_date: string | null; status: string; notes: string | null };
const STATUSES = ["todo", "in_progress", "review", "done", "blocked"];
const label = (s: string) => s.replace("_", " ");

export function CloseModule() {
  const sb = supabaseBrowser(); const toast = useToast();
  const periods = useAsync(async () => (await sb.from("cc_close_periods").select("*").order("created_at", { ascending: false })).data as Period[], []);
  const [sel, setSel] = useState<string | null>(null);
  const pid = sel ?? periods.data?.[0]?.id ?? null;
  const tasks = useAsync(async () => pid ? ((await sb.from("cc_close_tasks").select("*").eq("period_id", pid).order("due_date", { nullsFirst: false }).order("created_at")).data as Task[]) : [], [pid]);
  const [filter, setFilter] = useState("all"); const [open, setOpen] = useState<Task | null>(null);
  const [newPeriod, setNewPeriod] = useState({ name: "", end: "" });
  const [t, setT] = useState({ title: "", category: "General", assignee: "", due: "" });

  async function addPeriod(e: React.FormEvent) {
    e.preventDefault(); if (!newPeriod.name.trim()) return;
    const { data, error } = await sb.from("cc_close_periods").insert({ name: newPeriod.name.trim(), period_end: newPeriod.end || null }).select().single();
    if (error) return toast.err(error.message);
    setNewPeriod({ name: "", end: "" }); setSel(data.id); periods.reload(); toast.ok("Period created");
  }
  async function addTask(e: React.FormEvent) {
    e.preventDefault(); if (!pid || !t.title.trim()) return;
    const { error } = await sb.from("cc_close_tasks").insert({ period_id: pid, title: t.title.trim(), category: t.category || "General", assignee: t.assignee || null, due_date: t.due || null });
    if (error) return toast.err(error.message);
    setT({ title: "", category: t.category, assignee: "", due: "" }); tasks.reload();
  }
  async function setStatus(task: Task, status: string) {
    const { error } = await sb.from("cc_close_tasks").update({ status, completed_at: status === "done" ? new Date().toISOString() : null }).eq("id", task.id);
    if (error) return toast.err(error.message); tasks.reload();
  }
  async function del(task: Task) { const { error } = await sb.from("cc_close_tasks").delete().eq("id", task.id); if (error) return toast.err(error.message); tasks.reload(); }
  async function importCsv(file: File) {
    if (!pid) return toast.err("Create a period first");
    const rows = parseCsv(await file.text()); const end = periods.data?.find((p) => p.id === pid)?.period_end;
    const payload = rows.filter((r) => r.task || r.title).map((r) => {
      let due: string | null = null; if (r.due_date) due = r.due_date; else if (r.due_day && end) { const d = new Date(end + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + Number(r.due_day)); due = d.toISOString().slice(0, 10); }
      return { period_id: pid, title: r.task || r.title, category: r.category || "General", assignee: r.assignee || null, due_date: due, notes: r.notes || null };
    });
    if (!payload.length) return toast.err("No rows found. Expected a 'task' column.");
    const { error } = await sb.from("cc_close_tasks").insert(payload); if (error) return toast.err(error.message);
    tasks.reload(); toast.ok(`Imported ${payload.length} tasks`);
  }

  const list = (tasks.data ?? []).filter((x) => filter === "all" || x.status === filter);
  const done = (tasks.data ?? []).filter((x) => x.status === "done").length; const total = tasks.data?.length ?? 0;
  const byCat = Object.entries((tasks.data ?? []).reduce<Record<string, { d: number; n: number }>>((m, x) => { (m[x.category] ??= { d: 0, n: 0 }).n++; if (x.status === "done") m[x.category].d++; return m; }, {}));

  return (
    <>
      <PageTitle title="Close checklist" sub="Plan the close, assign owners, collect evidence and track progress." />
      {toast.node}
      <Panel className="mb-6">
        <div className="flex flex-wrap items-end gap-4">
          <div className="min-w-[12rem]"><label className="label">Period</label>
            <select className="input" value={pid ?? ""} onChange={(e) => setSel(e.target.value)} disabled={!periods.data?.length}>{periods.data?.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}{!periods.data?.length && <option>No periods yet</option>}</select></div>
          <form onSubmit={addPeriod} className="flex flex-wrap items-end gap-2">
            <div><label className="label">New period</label><input className="input w-44" placeholder="e.g. November 2026" value={newPeriod.name} onChange={(e) => setNewPeriod({ ...newPeriod, name: e.target.value })} /></div>
            <div><label className="label">Period end</label><input type="date" className="input" value={newPeriod.end} onChange={(e) => setNewPeriod({ ...newPeriod, end: e.target.value })} /></div>
            <button className="btn btn-dark"><Plus size={15} />Create</button>
          </form>
        </div>
      </Panel>

      {pid && (
        <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
          <div className="space-y-6">
            <Panel title="Tasks" actions={
              <div className="flex items-center gap-2">
                <select className="input h-8 w-36 text-sm" value={filter} onChange={(e) => setFilter(e.target.value)}><option value="all">All statuses</option>{STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}</select>
                <label className="btn btn-outline h-8 cursor-pointer text-xs"><Upload size={13} />Import CSV<input type="file" accept=".csv,text/csv" hidden onChange={(e) => e.target.files?.[0] && importCsv(e.target.files[0])} /></label>
              </div>}>
              <form onSubmit={addTask} className="mb-5 grid gap-2 sm:grid-cols-[2fr_1fr_1fr_auto_auto]">
                <input className="input" placeholder="Add a task…" value={t.title} onChange={(e) => setT({ ...t, title: e.target.value })} aria-label="Task title" />
                <input className="input" placeholder="Category" value={t.category} onChange={(e) => setT({ ...t, category: e.target.value })} aria-label="Category" />
                <input className="input" placeholder="Assignee" value={t.assignee} onChange={(e) => setT({ ...t, assignee: e.target.value })} aria-label="Assignee" />
                <input type="date" className="input" value={t.due} onChange={(e) => setT({ ...t, due: e.target.value })} aria-label="Due date" />
                <button className="btn btn-dark">Add</button>
              </form>
              {tasks.loading ? <Spinner /> : list.length === 0 ? <Empty>No tasks yet. Add one above or import our <a className="underline" href="/api/templates/month-end-close-checklist">close checklist template</a>.</Empty> : (
                <ul className="divide-y divide-ink/10">
                  {list.map((x) => (
                    <li key={x.id} className="flex flex-wrap items-center gap-3 py-3">
                      <input type="checkbox" checked={x.status === "done"} onChange={(e) => setStatus(x, e.target.checked ? "done" : "todo")} aria-label={`Mark ${x.title} done`} className="h-4 w-4 accent-[#7036ff]" />
                      <div className="min-w-0 flex-1"><button onClick={() => setOpen(x)} className={`text-left text-[15px] hover:text-brand ${x.status === "done" ? "text-ink/40 line-through" : ""}`}>{x.title}</button>
                        <div className="text-xs text-ink/50">{x.category}{x.assignee ? ` · ${x.assignee}` : ""}{x.due_date ? ` · due ${x.due_date}` : ""}</div></div>
                      <select value={x.status} onChange={(e) => setStatus(x, e.target.value)} className={`rounded px-2 py-1 text-xs ${statusPill[x.status]}`} aria-label="Status">{STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}</select>
                      <button onClick={() => setOpen(x)} aria-label="Details" className="text-ink/40 hover:text-brand"><MessageSquare size={15} /></button>
                      <button onClick={() => del(x)} aria-label="Delete task" className="text-ink/40 hover:text-red-600"><Trash2 size={15} /></button>
                    </li>))}
                </ul>)}
            </Panel>
          </div>
          <div className="space-y-6">
            <Panel title="Progress"><div className="font-display text-5xl font-light">{total ? Math.round((done / total) * 100) : 0}%</div><div className="mt-1 text-sm text-ink/60">{done} of {total} done</div>
              <div className="mt-3 h-2 rounded-full bg-ink/10"><div className="h-full rounded-full bg-brand" style={{ width: `${total ? (done / total) * 100 : 0}%` }} /></div></Panel>
            <Panel title="By category">{byCat.length === 0 ? <p className="text-sm text-ink/50">No data</p> : <ul className="space-y-3 text-sm">{byCat.map(([c, v]) => <li key={c}><div className="flex justify-between"><span>{c}</span><span className="text-ink/60">{v.d}/{v.n}</span></div><div className="mt-1 h-1.5 rounded-full bg-ink/10"><div className="h-full rounded-full bg-brand/70" style={{ width: `${(v.d / v.n) * 100}%` }} /></div></li>)}</ul>}</Panel>
          </div>
        </div>
      )}
      {open && <TaskDrawer task={open} onClose={() => { setOpen(null); tasks.reload(); }} />}
    </>
  );
}

function TaskDrawer({ task, onClose }: { task: Task; onClose: () => void }) {
  const sb = supabaseBrowser(); const toast = useToast();
  const [notes, setNotes] = useState(task.notes ?? ""); const [body, setBody] = useState("");
  const comments = useAsync(async () => (await sb.from("cc_task_comments").select("*").eq("task_id", task.id).order("created_at")).data as { id: string; body: string; created_at: string }[], [task.id]);
  const files = useAsync(async () => (await sb.from("cc_attachments").select("*").eq("entity", "task").eq("entity_id", task.id).order("created_at")).data as { id: string; name: string; path: string; size: number }[], [task.id]);
  async function saveNotes() { const { error } = await sb.from("cc_close_tasks").update({ notes }).eq("id", task.id); error ? toast.err(error.message) : toast.ok("Notes saved"); }
  async function comment(e: React.FormEvent) { e.preventDefault(); if (!body.trim()) return; const { error } = await sb.from("cc_task_comments").insert({ task_id: task.id, body: body.trim() }); if (error) return toast.err(error.message); setBody(""); comments.reload(); }
  async function upload(f: File) {
    if (f.size > 10 * 1024 * 1024) return toast.err("Files must be under 10 MB");
    const { data: { user } } = await sb.auth.getUser(); if (!user) return;
    const path = `${user.id}/task/${task.id}/${Date.now()}-${f.name.replace(/[^\w.\-]/g, "_")}`;
    const up = await sb.storage.from("cc_documents").upload(path, f); if (up.error) return toast.err(up.error.message);
    const { error } = await sb.from("cc_attachments").insert({ entity: "task", entity_id: task.id, path, name: f.name, size: f.size }); if (error) return toast.err(error.message);
    files.reload(); toast.ok("File attached");
  }
  async function open(path: string) { const { data, error } = await sb.storage.from("cc_documents").createSignedUrl(path, 60); if (error) return toast.err(error.message); window.open(data.signedUrl, "_blank"); }
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-ink/30" onClick={onClose}>
      <div className="h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        {toast.node}
        <div className="flex items-start justify-between gap-3"><h2 className="font-display text-2xl font-light">{task.title}</h2><button onClick={onClose} aria-label="Close"><X /></button></div>
        <label className="label mt-6">Notes</label><textarea className="input" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} onBlur={saveNotes} />
        <h3 className="mt-6 flex items-center gap-2 text-sm font-medium"><Paperclip size={14} />Attachments</h3>
        <ul className="mt-2 space-y-1 text-sm">{files.data?.map((f) => <li key={f.id}><button className="underline hover:text-brand" onClick={() => open(f.path)}>{f.name}</button></li>)}{!files.data?.length && <li className="text-ink/50">None yet</li>}</ul>
        <label className="btn btn-outline mt-3 h-8 cursor-pointer text-xs"><Upload size={13} />Upload file<input type="file" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} /></label>
        <h3 className="mt-8 flex items-center gap-2 text-sm font-medium"><MessageSquare size={14} />Comments</h3>
        <ul className="mt-3 space-y-3">{comments.data?.map((c) => <li key={c.id} className="rounded bg-cream p-3 text-sm">{c.body}<div className="mt-1 text-xs text-ink/40">{new Date(c.created_at).toLocaleString()}</div></li>)}</ul>
        <form onSubmit={comment} className="mt-3 flex gap-2"><input className="input" placeholder="Add a comment" value={body} onChange={(e) => setBody(e.target.value)} /><button className="btn btn-dark">Post</button></form>
      </div>
    </div>
  );
}
