"use client";
import { supabaseBrowser } from "@/lib/supabase/client";
import { PageTitle, Panel, Empty, Spinner, useAsync } from "@/components/app/ui";
type N = { id: string; title: string; body: string | null; read: boolean; created_at: string };
export function Gate0() {
  const sb = supabaseBrowser();
  const n = useAsync(async () => (await sb.from("cc_notifications").select("*").order("created_at", { ascending: false }).limit(50)).data as N[], []);
  async function markAll() { await sb.from("cc_notifications").update({ read: true }).eq("read", false); n.reload(); window.dispatchEvent(new Event("focus")); }
  async function mark(id: string) { await sb.from("cc_notifications").update({ read: true }).eq("id", id); n.reload(); }
  return (<>
    <PageTitle title="Notifications" actions={<button className="btn btn-outline" onClick={markAll}>Mark all read</button>} />
    <Panel>{n.loading ? <Spinner /> : !n.data?.length ? <Empty>You're all caught up.</Empty> : <ul className="divide-y divide-ink/10">{n.data.map((x) => <li key={x.id} className={`flex items-start gap-3 py-3 ${x.read ? "opacity-60" : ""}`}><span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${x.read ? "bg-ink/20" : "bg-brand"}`} /><div className="flex-1"><div className="text-[15px]">{x.title}</div>{x.body && <div className="text-sm text-ink/60">{x.body}</div>}<div className="mt-1 text-xs text-ink/40">{new Date(x.created_at).toLocaleString()}</div></div>{!x.read && <button className="text-xs underline" onClick={() => mark(x.id)}>Mark read</button>}</li>)}</ul>}</Panel>
  </>);
}
