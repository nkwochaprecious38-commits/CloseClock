// NOTE: All customer names, quotes and metrics below are SAMPLE PLACEHOLDERS for launch.
// Replace with verified customer stories before promoting the site publicly.
export const SHOW_SAMPLE_NOTE = true;

export const logos = [
  { name: "Halden", glyph: "◆", case: true, slug: "halden" },
  { name: "MERIDIAN", glyph: "◍", case: false },
  { name: "Brightwell", glyph: "▰", case: true, slug: "brightwell" },
  { name: "Orbital", glyph: "◈", case: true, slug: "orbital" },
  { name: "Kestrel", glyph: "✦", case: false },
  { name: "northwind", glyph: "◢", case: true, slug: "northwind" },
  { name: "Lumen", glyph: "✺", case: true, slug: "lumen" },
  { name: "Vantage", glyph: "▲", case: false },
  { name: "Fieldstone", glyph: "⬢", case: true, slug: "fieldstone" },
  { name: "Tessera", glyph: "▣", case: false },
];

export type Quote = { quote: string; name: string; role: string; company: string };
export const quotes: Quote[] = [
  { quote: "CloseClock had features other tools didn't. The data capabilities and AI set it apart, instead of feeling like one more checklist and reconciliation tool.", name: "Avery Collins", role: "Director of Accounting", company: "Halden" },
  { quote: "It has transformed how we close our books each month, cutting manual work and the endless digging through spreadsheets, so we can focus on strategic work.", name: "Priya Raman", role: "Sr. Director of Accounting", company: "Brightwell" },
  { quote: "The flux tool makes finding and booking accruals a breeze. Reconciliations make it easy to set thresholds and uncover issues in GL accounts.", name: "Marcus Webb", role: "Assistant Controller", company: "Fieldstone" },
  { quote: "As CFO, CloseClock lets me finish my review in a fraction of the time it used to take. I see exactly what changed and why.", name: "Elena Duarte", role: "Chief Financial Officer", company: "Orbital" },
  { quote: "Modern and AI-native. Other tools are bolting AI on; CloseClock was designed around it from the first line of code.", name: "Tom Okafor", role: "Head of Technical Accounting", company: "northwind" },
];

export type CaseStudy = {
  slug: string; company: string; title: string; industry: string; size: string; erp: string;
  stats: { value: string; label: string }[]; quote: Quote; challenge: string[]; solution: string[]; result: string[];
};
const mk = (slug: string, company: string, title: string, industry: string, size: string, erp: string, stats: CaseStudy["stats"], q: Quote, challenge: string[], solution: string[], result: string[]): CaseStudy =>
  ({ slug, company, title, industry, size, erp, stats, quote: q, challenge, solution, result });

export const cases: CaseStudy[] = [
  mk("halden", "Halden", "How Halden moved from a 9-day to a 5-day close", "Fintech", "250 employees", "NetSuite",
    [{ value: "44%", label: "Faster close" }, { value: "310", label: "Recs automated" }, { value: "0", label: "Audit adjustments" }], quotes[0],
    ["Halden's accounting team lived in spreadsheets, tracking more than 300 close tasks across three entities by hand.", "Reconciliations were reviewed late in the process, so surprises landed in the final days of the close."],
    ["The team moved every task into the CloseClock checklist and tagged it by entity and control.", "Auto-reconciliations and transaction monitors surfaced exceptions during the month rather than after it."],
    ["Time to close dropped from nine business days to five within two quarters.", "External auditors now receive read-only access and pull their own evidence."]),
  mk("brightwell", "Brightwell", "Brightwell shaves two days off month-end with automation", "Consumer finance", "600 employees", "NetSuite",
    [{ value: "2 days", label: "Saved at month-end" }, { value: "3x", label: "Team output" }, { value: "80%", label: "Flux drafts by AI" }], quotes[1],
    ["Month-end required a dedicated analyst to chase owners for variance explanations.", "Bank reconciliations consumed the first three days of every close."],
    ["Flux analysis drafts commentary from GL detail; owners approve or edit instead of writing from scratch.", "Cash matching rules clear the bulk of bank activity automatically."],
    ["The team now closes in four days and spends the recovered time on forecasting."]),
  mk("orbital", "Orbital", "Orbital's CFO reviews the close in 10% of the time", "Infrastructure software", "400 employees", "Sage Intacct",
    [{ value: "90%", label: "Less review time" }, { value: "4 days", label: "Time to close" }, { value: "22%", label: "Faster close" }], quotes[3],
    ["The CFO reviewed a 60-tab workbook each month and still found issues late."],
    ["Review notes, status and balances now live next to the numbers in CloseClock."],
    ["Review time fell by roughly 90%, and sign-off is tracked automatically."]),
  mk("northwind", "northwind", "northwind picks an AI-native platform for its public-company close", "Healthcare technology", "1,100 employees", "NetSuite",
    [{ value: "33%", label: "Close reduction" }, { value: "100%", label: "SOX evidence captured" }, { value: "6", label: "Entities consolidated" }], quotes[4],
    ["Preparing for public-company controls meant documenting every step of the close."],
    ["Checklist controls, comments and attachments were centralized with timestamps and an audit trail."],
    ["Evidence collection for quarterly review now happens as a by-product of the close."]),
  mk("lumen", "Lumen", "Lumen replaces recurring journal entries with flows", "Consumer subscription", "180 employees", "QuickBooks",
    [{ value: "2 FTEs", label: "Work eliminated" }, { value: "95%", label: "Bank match rate" }, { value: "1 day", label: "Faster billing" }], quotes[0],
    ["Usage-based revenue required manual spreadsheets and recurring entries every month."],
    ["Usage events are matched to contract logic and revenue is scheduled automatically."],
    ["Two full-time equivalents of billing and revenue work were removed from the monthly cycle."]),
  mk("fieldstone", "Fieldstone", "Fieldstone builds audit-ready documentation into the close", "Real estate technology", "320 employees", "NetSuite",
    [{ value: "5 days", label: "Time to close" }, { value: "40%", label: "Fewer review notes" }, { value: "1", label: "Clean audit cycle" }], quotes[2],
    ["Audit requests came in as emails and screenshots scattered across the team."],
    ["Every task, comment and attachment is time-stamped in CloseClock; auditors log in read-only."],
    ["The year-end audit completed with no PBC list back-and-forth."]),
];
