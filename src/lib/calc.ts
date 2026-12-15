/** Deterministic accounting math. All money is handled in integer cents to avoid floating-point drift. */
export const toCents = (n: number | string) => Math.round(Number(String(n).replace(/[$,\s]/g, "").replace(/^\((.*)\)$/, "-$1")) * 100);
export const fromCents = (c: number) => c / 100;
export const money = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

/* ── Flux ── */
export type FluxInput = { account: string; prior: number; current: number };
export type FluxRow = FluxInput & { delta: number; pct: number | null; flagged: boolean; reason: string };
export function computeFlux(rows: FluxInput[], pctThreshold: number, absThreshold: number): FluxRow[] {
  return rows.map((r) => {
    const p = toCents(r.prior), c = toCents(r.current), d = c - p;
    const pct = p === 0 ? (c === 0 ? 0 : null) : (d / Math.abs(p)) * 100;
    const overAbs = Math.abs(d) >= absThreshold * 100;
    const overPct = pct === null ? d !== 0 : Math.abs(pct) >= pctThreshold;
    const flagged = overAbs && overPct;
    return { account: r.account, prior: fromCents(p), current: fromCents(c), delta: fromCents(d), pct: pct === null ? null : Math.round(pct * 100) / 100, flagged,
      reason: flagged ? `Changed ${fromCents(d) >= 0 ? "+" : ""}${fromCents(d).toFixed(2)}${pct === null ? " (new balance)" : ` (${pct.toFixed(1)}%)`}, above both thresholds` : "" };
  });
}

/* ── Reconciliation ── */
export function reconVariance(gl: number, support: number, items: { amount: number; side: "gl" | "support" }[]) {
  const g = toCents(gl) + items.filter((i) => i.side === "gl").reduce((s, i) => s + toCents(i.amount), 0);
  const s = toCents(support) + items.filter((i) => i.side === "support").reduce((t, i) => t + toCents(i.amount), 0);
  return { adjustedGl: fromCents(g), adjustedSupport: fromCents(s), variance: fromCents(g - s), reconciled: g === s };
}

/* ── Cash matching ── */
export type Txn = { id: string; date: string; description: string; amount: number };
export type MatchPair = { bank: Txn; gl: Txn; rule: string; dayDiff: number };
const dayNum = (d: string) => Math.floor(Date.parse(d + "T00:00:00Z") / 86400000);
export function matchCash(bank: Txn[], gl: Txn[], windowDays: number) {
  const usedGl = new Set<string>(); const pairs: MatchPair[] = []; const remBank: Txn[] = [];
  const ordered = [...bank].sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
  const passes: [string, number][] = [["Exact amount, same day", 0], [`Exact amount within ${windowDays} day${windowDays === 1 ? "" : "s"}`, windowDays]];
  const pending = new Set(ordered.map((b) => b.id));
  for (const [rule, win] of passes) {
    for (const b of ordered) {
      if (!pending.has(b.id)) continue;
      let best: Txn | null = null, bestDiff = Infinity;
      for (const g of gl) {
        if (usedGl.has(g.id) || toCents(g.amount) !== toCents(b.amount)) continue;
        const diff = Math.abs(dayNum(g.date) - dayNum(b.date));
        if (diff <= win && diff < bestDiff) { best = g; bestDiff = diff; }
      }
      if (best) { usedGl.add(best.id); pending.delete(b.id); pairs.push({ bank: b, gl: best, rule, dayDiff: bestDiff }); }
    }
  }
  for (const b of ordered) if (pending.has(b.id)) remBank.push(b);
  const remGl = gl.filter((g) => !usedGl.has(g.id));
  // closest candidates for exceptions (same sign, nearest amount) to help review
  const suggestions = remBank.map((b) => ({ bankId: b.id, candidates: [...remGl].sort((x, y) => Math.abs(toCents(x.amount) - toCents(b.amount)) - Math.abs(toCents(y.amount) - toCents(b.amount))).slice(0, 2).map((g) => g.id) }));
  return { pairs, unmatchedBank: remBank, unmatchedGl: remGl, suggestions, matchRate: bank.length ? Math.round((pairs.length / bank.length) * 1000) / 10 : 0 };
}

/* ── Transaction monitors ── */
export type MonitorKind = "large_amount" | "duplicate" | "round_amount" | "weekend" | "missing_memo";
export type MonRow = { row: number; date: string; vendor: string; amount: number; memo: string };
export type Finding = { rule: string; kind: MonitorKind; row: number; detail: string };
export function runMonitors(rows: MonRow[], rules: { name: string; kind: MonitorKind; params: Record<string, number> }[]): Finding[] {
  const out: Finding[] = [];
  for (const r of rules) {
    if (r.kind === "large_amount") { const t = r.params.threshold ?? 10000; rows.forEach((x) => Math.abs(x.amount) >= t && out.push({ rule: r.name, kind: r.kind, row: x.row, detail: `${x.vendor}: ${money(x.amount)} meets or exceeds ${money(t)}` })); }
    if (r.kind === "duplicate") { const seen = new Map<string, number>(); rows.forEach((x) => { const k = `${x.vendor.toLowerCase()}|${toCents(x.amount)}|${x.date}`; if (seen.has(k)) out.push({ rule: r.name, kind: r.kind, row: x.row, detail: `${x.vendor} ${money(x.amount)} on ${x.date} duplicates row ${seen.get(k)}` }); else seen.set(k, x.row); }); }
    if (r.kind === "round_amount") { const m = r.params.min ?? 1000; rows.forEach((x) => { const c = Math.abs(toCents(x.amount)); if (c >= m * 100 && c % 100000 === 0) out.push({ rule: r.name, kind: r.kind, row: x.row, detail: `${x.vendor}: round amount ${money(x.amount)}` }); }); }
    if (r.kind === "weekend") rows.forEach((x) => { const d = new Date(x.date + "T00:00:00Z").getUTCDay(); if (d === 0 || d === 6) out.push({ rule: r.name, kind: r.kind, row: x.row, detail: `${x.vendor}: posted on a weekend (${x.date})` }); });
    if (r.kind === "missing_memo") rows.forEach((x) => { if (!x.memo.trim()) out.push({ rule: r.name, kind: r.kind, row: x.row, detail: `${x.vendor} ${money(x.amount)}: no memo` }); });
  }
  return out.sort((a, b) => a.row - b.row);
}

/* ── Revenue schedule (straight-line, month convention, exact to the cent) ── */
export function revenueSchedule(total: number, startDate: string, months: number) {
  const totalC = toCents(total); const base = Math.trunc(totalC / months); let rem = totalC - base * months;
  const [y, m] = startDate.split("-").map(Number); let cum = 0;
  return Array.from({ length: months }, (_, i) => {
    const c = base + (rem > 0 ? (rem--, 1) : 0); cum += c;
    const idx = (m - 1) + i; const period = `${y + Math.floor(idx / 12)}-${String((idx % 12) + 1).padStart(2, "0")}`;
    return { period, recognized: fromCents(c), cumulative: fromCents(cum), deferred: fromCents(totalC - cum) };
  });
}
