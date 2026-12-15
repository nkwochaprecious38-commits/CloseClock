import { Check, Folder, FileText, Sparkles, Clock } from "lucide-react";

const shell = "rounded-lg border border-ink/10 bg-white shadow-[0_12px_40px_rgba(8,7,7,.10)]";

export function ChecklistMock() {
  const rows = [
    ["Confirm all bank statements are in Google Drive", true, true],
    ["Save all bank and credit card statements to Drive", false, false],
    ["CFO Quarterly Review", false, false],
    ["Post accruals for payroll and bonuses", true, false],
  ] as const;
  return (
    <div className="w-full max-w-sm space-y-2.5 p-2">
      <div className="flex items-center gap-2 rounded-md bg-white px-3 py-2 text-xs shadow"><Folder size={13} /> Cash &amp; Cash Equivalents (15)</div>
      {rows.map(([t, c, hl], i) => (
        <div key={i} className={`flex items-center gap-2 rounded-md px-3 py-3 text-xs shadow ${hl ? "bg-[#e9e6ff]" : "bg-white"}`}>
          <span className={`grid h-3.5 w-3.5 place-items-center rounded-sm border ${c ? "bg-brand border-brand text-white" : "border-ink/30"}`}>{c && <Check size={10} />}</span>
          <FileText size={13} className="text-ink/50" /> <span className={hl ? "font-medium" : ""}>{t}</span>
        </div>
      ))}
    </div>
  );
}

export function ChartMock({ title = "Revenue", pts = [40, 52, 46, 58, 55, 70, 88] }: { title?: string; pts?: number[] }) {
  const w = 300, h = 150, max = 100;
  const d = pts.map((p, i) => `${(i / (pts.length - 1)) * w},${h - (p / max) * h}`);
  return (
    <div className={`${shell} w-full max-w-sm p-4`}>
      <div className="mb-2 text-xs text-ink/60">{title}</div>
      <svg viewBox={`-6 -6 ${w + 12} ${h + 24}`} className="w-full">
        {[0, 1, 2, 3].map((i) => <line key={i} x1="0" x2={w} y1={(i * h) / 3} y2={(i * h) / 3} stroke="#08070714" strokeDasharray="3 4" />)}
        <polygon points={`0,${h} ${d.join(" ")} ${w},${h}`} fill="#7036ff1f" />
        <polyline points={d.join(" ")} fill="none" stroke="#7036ff" strokeWidth="1.6" />
        {d.map((p, i) => { const [x, y] = p.split(","); return <circle key={i} cx={x} cy={y} r="3" fill="#fff" stroke="#7036ff" />; })}
        {["Jul 25", "Aug 25", "Sep 25", "Oct 25"].map((l, i) => <text key={l} x={(i / 3) * w} y={h + 16} fontSize="8" fill="#0807078a" textAnchor="middle">{l}</text>)}
      </svg>
    </div>
  );
}

export function AgentMock() {
  return (
    <div className={`${shell} w-full max-w-sm overflow-hidden`}>
      <div className="border-b border-ink/10 px-4 py-2.5 text-xs font-medium">Agent</div>
      <div className="space-y-3 p-4 text-xs">
        <div className="ml-6 rounded-md bg-brand p-3 text-white">Draft a slide outlining June bookings, billings and recognized revenue for our top 10 largest customers.</div>
        <div className="rounded-md border border-ink/10 p-3">
          <div className="mb-2 text-ink/50">Ran 3 tools</div>
          {["query_billing · June Billings", "query_revenue · June recognized", "query_contracts · 10 contracts"].map((t) => (
            <div key={t} className="flex items-center gap-2 py-0.5 font-mono text-[11px]"><Check size={12} className="text-emerald-600" />{t}</div>
          ))}
        </div>
        <div className="rounded-md border border-ink/10 px-3 py-2 text-ink/50">Ask…</div>
      </div>
    </div>
  );
}

export function MatchMock() {
  const rows = [["ACH CREDIT STRIPE PAYOUT", "$12,480.00", "Matched · 99%"], ["CHECK #4412 — OFFICE LEASE", "-$8,250.00", "Matched · rule"], ["WIRE OUT — VENDOR 2291", "-$3,114.20", "Suggested"], ["CARD 0098 AWS", "-$1,904.73", "Matched · 97%"]];
  return (
    <div className={`${shell} w-full max-w-md p-3 text-xs`}>
      <div className="mb-2 flex justify-between px-1 text-ink/50"><span>Bank feed</span><span>Match rate 94%</span></div>
      {rows.map(([a, b, c]) => (
        <div key={a} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 border-t border-ink/10 px-1 py-2.5">
          <span className="truncate font-mono text-[11px]">{a}</span><span>{b}</span>
          <span className={`rounded px-1.5 py-0.5 text-[10px] ${c.startsWith("Matched") ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{c}</span>
        </div>
      ))}
    </div>
  );
}

export function RunsMock() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      {[["Duplicate invoice check", "every day at 08:00", "13 hr. ago"], ["Collections follow-up", "weekdays at 13:00", "8 hr. ago"]].map(([t, s, l]) => (
        <div key={t} className={`${shell} p-4 text-xs`}>
          <div className="mb-3 text-sm font-medium">{t}</div>
          <div className="flex items-center gap-2 text-ink/60"><Clock size={12} /> {s}</div>
          <div className="mt-1 text-ink/60">Last run <b className="text-ink">{l}</b></div>
          <div className="mt-3 flex gap-1.5"><i className="h-1.5 w-1.5 rounded-full bg-emerald-500" /><i className="h-1.5 w-1.5 rounded-full bg-emerald-500" /><i className="h-1.5 w-1.5 rounded-full bg-emerald-500" /></div>
        </div>
      ))}
    </div>
  );
}

export function LedgerMock() {
  return (
    <div className={`${shell} w-full max-w-sm p-4 text-xs`}>
      <div className="ml-4 mb-3 rounded-md bg-brand p-3 text-white">Set up a ledger for royalties on film. We owe actors and writers every time it streams.</div>
      <div className="rounded-md border border-ink/10 p-3">
        <div className="mb-2 flex items-center gap-2">Custom Ledger Recipe <span className="rounded bg-brand px-1.5 text-[10px] text-white">Workflow</span></div>
        {["Inject royalties spreadsheet", "Propose accounts", "Define movement", "Create ledger", "Match the wire"].map((t, i) => (
          <div key={t} className="flex items-center gap-2 py-1"><span className={`grid h-3.5 w-3.5 place-items-center rounded-full border ${i < 2 ? "bg-ink text-white border-ink" : "border-ink/30"}`}>{i < 2 && <Check size={9} />}</span>{t}</div>
        ))}
      </div>
    </div>
  );
}

export function FlowMock() {
  const col = (title: string, items: string[]) => (
    <div className="space-y-2"><div className="text-[11px] font-medium">{title}</div>{items.map((i) => <div key={i} className="rounded border border-ink/10 bg-white px-2.5 py-2 text-[11px] shadow-sm">{i}</div>)}</div>
  );
  return (
    <div className={`${shell} w-full p-5`}>
      <div className="mb-4 flex items-center justify-between border-b border-ink/10 pb-3 text-xs"><span><b>Accounting</b> / Overview</span><span className="rounded bg-ink px-2 py-1 text-white">Post All</span></div>
      <div className="grid grid-cols-3 gap-6 md:gap-16">
        {col("Sources", ["Stripe", "Ramp", "Brex", "JPMorgan Chase", "Mercury"])}
        {col("Flows", ["Stripe Balance Transaction", "Ramp Transaction", "Bank Line · Chase", "Reimbursement"])}
        {col("Ledgers", ["Revenue · 5 unposted", "Spend · 2 unposted", "Bank · All posted", "Deferred Revenue", "Fixed Assets"])}
      </div>
    </div>
  );
}

export function ReconMock() {
  return (
    <div className={`${shell} w-full max-w-sm p-4 text-xs`}>
      <div className="mb-3 text-sm font-medium">1010 · Operating Cash</div>
      {[["Balance per GL", "$482,115.40"], ["Balance per bank", "$479,903.15"], ["Outstanding checks", "$2,412.25"], ["Deposit in transit", "($200.00)"]].map(([a, b]) => (
        <div key={a} className="flex justify-between border-t border-ink/10 py-2"><span className="text-ink/60">{a}</span><span>{b}</span></div>
      ))}
      <div className="mt-2 flex items-center justify-between rounded bg-emerald-50 px-2 py-2 text-emerald-700"><span>Variance</span><b>$0.00 · Reconciled</b></div>
    </div>
  );
}

export function CommentsMock() {
  return (
    <div className={`${shell} w-full max-w-sm p-4 text-xs`}>
      <div className="mb-3 font-medium">Comments &amp; Activity</div>
      {[["Parker G.", "Post interest transactions manually in investment account as Blocking", "2 yrs ago"], ["Adam H.", "returned Note in Google Drive", "21 days ago"], ["Ryan G.", "What happened? @Alex can you resolve by 9/8/2025?", "7 days ago"], ["Brian T.", "set Run prepaid expense review query as Blocking", "7 days ago"]].map(([n, t, d]) => (
        <div key={t} className="flex gap-2 border-t border-ink/10 py-2.5">
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand/15 text-[10px] text-brand">{n[0]}</span>
          <div><b>{n}</b> <span className="text-ink/70">{t}</span><div className="text-ink/40">{d}</div></div>
        </div>
      ))}
    </div>
  );
}

export function AppMock() {
  const nav = ["Home", "Inbox", "Assistant", "Data Platform", "Monitors", "Reports", "Cash", "Close", "Overview", "Checklist", "Reconcile", "Flux Analysis"];
  return (
    <div className="overflow-hidden rounded-xl border border-ink/20 bg-white shadow-2xl">
      <div className="flex">
        <div className="hidden w-40 shrink-0 border-r border-ink/10 bg-cream p-3 text-[11px] sm:block">
          {nav.map((n, i) => <div key={n} className={`rounded px-2 py-1.5 ${n === "Overview" ? "bg-white font-medium shadow-sm" : "text-ink/70"} ${i > 7 ? "ml-3" : ""}`}>{n}</div>)}
        </div>
        <div className="flex-1 p-4">
          <div className="mb-3 text-xs font-medium">Overview</div>
          <div className="mb-2 text-[11px] text-ink/50">Close pacing</div>
          <ChartMock title="" pts={[20, 30, 45, 52, 66, 78, 92]} />
          <div className="mt-4 text-xs font-medium">Tasks</div>
          {["Reconcile operating cash", "Post payroll accrual", "Review flux commentary"].map((t) => (
            <div key={t} className="mt-2 flex items-center justify-between rounded border border-ink/10 px-3 py-2 text-[11px]"><span>{t}</span><span className="rounded bg-brand/10 px-1.5 text-brand">Prepare</span></div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AiMock() {
  return (
    <div className={`${shell} w-full max-w-sm p-4 text-xs`}>
      <div className="mb-2 flex items-center gap-2 font-medium"><Sparkles size={14} className="text-brand" /> Flux draft · Marketing expense</div>
      <p className="leading-relaxed text-ink/70">Marketing expense rose <b className="text-ink">$84.2K (+31%)</b> versus prior month, driven by a conference sponsorship booked in October and a one-time agency retainer true-up.</p>
      <div className="mt-3 flex gap-2"><span className="rounded bg-emerald-50 px-2 py-1 text-emerald-700">Approve</span><span className="rounded bg-ink/5 px-2 py-1">Edit</span></div>
    </div>
  );
}

export const mockMap = { checklist: ChecklistMock, chart: ChartMock, agent: AgentMock, match: MatchMock, runs: RunsMock, ledger: LedgerMock, flow: FlowMock, recon: ReconMock, comments: CommentsMock, ai: AiMock } as const;
export type MockKey = keyof typeof mockMap;
export function Mock({ k }: { k: MockKey }) { const C = mockMap[k]; return <C />; }
