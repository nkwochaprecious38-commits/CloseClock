import type { MockKey } from "@/components/mocks/Mocks";

export type Block = { title: string; body: string[]; mock: MockKey; tone?: "cream" | "white" };
export type Product = {
  slug: string; name: string; eyebrow: string; headline: string; intro: string; trusted?: boolean;
  command?: { title: string; body: string }; blocks: Block[]; cta: string; app?: string; early?: boolean; related: string[];
};

export const products: Product[] = [
  { slug: "close", name: "Close Management", eyebrow: "Close Management", headline: "Cut days off your close", app: "/app/close",
    intro: "Drive efficiency with a close tool built for modern accounting teams. Organize tasks, orchestrate your agents, monitor progress and run the close, all while staying audit-ready.", trusted: true,
    command: { title: "The command center for the close", body: "CloseClock is where the close actually happens. Coordinate tasks, reconcile accounts and complete flux analysis in one place. With checklists, templates and supporting documents centralized, it becomes your team's financial knowledge base, bringing clarity, coordination and control to every close." },
    blocks: [
      { title: "A close custom to your company", body: ["Tag tasks by department, entity, control or anything else that fits your process. Whether you manage multiple entities or track SOX controls, tags keep you focused on what matters.", "Saved Views let you customize filters, displays and groupings, then save or share them so the whole team works from the same lens."], mock: "checklist" },
      { title: "Put your agents on the close", body: ["Point your AI workspace at CloseClock and agents handle the recurring work your checklist defines: accruals, commission updates, follow-ups.", "You review what comes back instead of assembling it, and every step is recorded alongside the rest of the close."], mock: "agent" },
      { title: "Documentation that's an auditor's dream", body: ["Every comment, task submission and attachment is time-stamped in a comprehensive audit trail. When auditors arrive, give them read-only access to review a complete record of what happened and who approved it."], mock: "comments" },
    ], cta: "Close with confidence", related: ["close-management", "reconcile", "variance-analysis"] },

  { slug: "close-management", name: "Close Checklist", eyebrow: "Close Management", headline: "A checklist your whole team can run", app: "/app/close",
    intro: "Turn the month-end spreadsheet into a living project plan with owners, due dates, dependencies, review sign-offs and attachments in one place.",
    blocks: [
      { title: "Templates that roll forward", body: ["Build your close once. Start every new period from a template that carries over tasks, owners, relative due dates and instructions.", "Adjust a period without touching the template, then fold improvements back in when the close is done."], mock: "checklist" },
      { title: "Prepare, review, sign off", body: ["Assign a preparer and a reviewer to each task. Reviewers see supporting files, comments and status without chasing anyone over email.", "Blocked items surface automatically so the controller knows where the close is stuck."], mock: "comments" },
      { title: "Progress at a glance", body: ["Track completion by day, by owner, by entity or by control. Spot the bottleneck on day two instead of day six."], mock: "chart" },
    ], cta: "Run a better close", related: ["close", "reconcile", "transaction-monitors"] },

  { slug: "reconcile", name: "Account Reconciliation", eyebrow: "Close Management", headline: "Reconcile the balance sheet. Review only the exceptions", app: "/app/reconciliations",
    intro: "Compare GL balances to bank, subledger and supporting balances, document reconciling items and certify accounts with a clear review trail.",
    blocks: [
      { title: "Automatic tie-outs", body: ["Enter or import supporting balances and CloseClock computes the variance, classifies reconciling items and flags what remains unexplained.", "Accounts that tie within your threshold are ready for review, so your team starts the close with a short list instead of a long one."], mock: "recon" },
      { title: "Evidence attached to the balance", body: ["Upload statements and schedules directly to the account. Reviewers see the balance, the support and the notes together."], mock: "comments" },
      { title: "Thresholds you control", body: ["Set materiality by account, by entity or globally. Low-risk accounts stay out of the way while the ones that matter get attention."], mock: "chart" },
    ], cta: "Reconcile with less effort", related: ["close", "cash-matching", "transaction-monitors"] },

  { slug: "variance-analysis", name: "Flux Analysis", eyebrow: "Close Management", headline: "Flux analysis that writes the first draft", app: "/app/flux",
    intro: "Compare any two periods, surface the variances that cross your thresholds, and draft commentary from the underlying detail. Owners approve and edit instead of starting from a blank page.",
    blocks: [
      { title: "Variance detection you can trust", body: ["Percentage and dollar thresholds are applied deterministically to every account, so the same data always produces the same flagged list.", "Download the output or save it to your close as supporting evidence."], mock: "chart" },
      { title: "AI-drafted explanations", body: ["For each flagged account, CloseClock drafts a short explanation grounded in the numbers you provided. Nothing is invented: if the data doesn't explain a movement, the draft says so.", "Each draft uses a small number of AI credits and is clearly marked for human review."], mock: "ai" },
      { title: "Review notes in one place", body: ["Keep reviewer questions and answers beside the variance, not scattered across chat threads."], mock: "comments" },
    ], cta: "Explain every movement", related: ["close", "reconcile", "analytics-suite"] },

  { slug: "transaction-monitors", name: "Transaction Monitors", eyebrow: "Close Management", headline: "Catch anomalies before the close begins", app: "/app/monitors",
    intro: "Run rules against transaction data continuously and surface duplicates, outliers and suspicious entries while there's still time to fix them.",
    blocks: [
      { title: "Rules for what matters", body: ["Flag large amounts, duplicate payments, round-number entries, weekend postings and transactions with missing memos. Tune the parameters for your business.", "Every finding links back to the source row so reviewers can act quickly."], mock: "runs" },
      { title: "Fewer surprises on day one", body: ["Findings accumulate through the month. By the time the close starts, the cleanup is mostly done."], mock: "chart" },
    ], cta: "Monitor every transaction", related: ["close", "reconcile", "cash-matching"] },

  { slug: "cash-management", name: "Cash Management", eyebrow: "Cash Management", headline: "Every transaction, matched", app: "/app/cash",
    intro: "Match bank activity to your general ledger automatically, clear the routine, and give your team a short, explained list of what's left.", trusted: true,
    command: { title: "Cash close in hours, not days", body: "Bank reconciliations and cash matching consume the first days of most closes. CloseClock applies your rules and AI suggestions to the volume, then hands people the exceptions that need judgment." },
    blocks: [
      { title: "Matching rules on any field", body: ["Match on amount, date window, memo text, reference numbers or combinations. Rules are transparent: every match shows exactly why it was made."], mock: "match" },
      { title: "Suggestions that improve every month", body: ["Unmatched items are grouped by pattern so one new rule can clear dozens of lines."], mock: "ai" },
      { title: "Bank feeds and statements", body: ["Connect live bank feeds or upload statements as CSV. Both flow into the same matching engine."], mock: "recon" },
    ], cta: "Match your cash", related: ["cash-matching", "journal-entry-automation", "reconcile"] },

  { slug: "cash-matching", name: "Cash Matching", eyebrow: "Cash Management", headline: "Match up to 95% of bank transactions automatically", app: "/app/cash",
    intro: "Upload a bank statement and your GL cash activity. CloseClock matches transactions one-to-one by amount and date window and shows the exceptions.",
    blocks: [
      { title: "Deterministic first, AI second", body: ["Exact and near-exact matches are computed with transparent logic. Only the ambiguous remainder goes to a suggestion step.", "You can see the match rate for every run."], mock: "match" },
      { title: "Unmatched, explained", body: ["Each exception lists the closest candidates so reviewers can decide quickly."], mock: "recon" },
    ], cta: "Start matching", related: ["cash-management", "journal-entry-automation", "reconcile"] },

  { slug: "journal-entry-automation", name: "JE Automation", eyebrow: "Cash Management", headline: "Journal entries that book themselves",
    intro: "Define recurring entries, bank fees, inter-company transfers and routine accruals once. CloseClock proposes, you approve, and the ERP stays in sync.",
    blocks: [
      { title: "From pattern to entry", body: ["Recognize recurring patterns in bank activity and turn them into reusable entry templates with the right accounts and dimensions."], mock: "ledger" },
      { title: "Approval before posting", body: ["Everything lands in a review queue first. Nothing posts to your ERP without a human or a policy you defined."], mock: "comments" },
    ], cta: "Automate recurring entries", early: true, related: ["cash-management", "cash-matching", "agentic-subledgers"] },

  { slug: "billing-and-revenue", name: "Billing & Revenue", eyebrow: "Billing & Revenue", headline: "Bill and recognize revenue for complex pricing models", app: "/app/revenue",
    intro: "From usage events to invoices to ASC 606 schedules, keep contracts, billing and revenue in one connected system.", trusted: true,
    command: { title: "Order to cash, connected", body: "Contracts drive invoices, invoices drive revenue, and revenue drives the close. When a contract changes, everything downstream updates with it." },
    blocks: [
      { title: "Usage-based billing", body: ["Ingest usage events and match them to contract terms. Exceptions are flagged before an invoice goes out."], mock: "flow" },
      { title: "Revenue schedules", body: ["Create contracts and generate recognition schedules instantly. Review every month's recognized and deferred amounts."], mock: "chart" },
      { title: "Audit-ready by design", body: ["Allocations, modifications and standalone selling price handling are documented for auditors."], mock: "comments" },
    ], cta: "Automate billing and revenue", related: ["billing", "revenue-recognition", "financial-data-platform"] },

  { slug: "billing", name: "Billing", eyebrow: "Billing & Revenue", headline: "Invoice on autopilot",
    intro: "A built-in billing engine for subscriptions, usage and milestone pricing, with collections follow-up handled by agents.", early: true,
    blocks: [
      { title: "Every pricing model", body: ["Flat, tiered, usage, committed-spend and hybrid pricing configured once and applied automatically."], mock: "ledger" },
      { title: "Collections that chase themselves", body: ["Agents follow up on overdue invoices on your schedule and log every touch."], mock: "runs" },
    ], cta: "See billing in action", related: ["billing-and-revenue", "revenue-recognition"] },

  { slug: "revenue-recognition", name: "Revenue Recognition", eyebrow: "Billing & Revenue", headline: "ASC 606 without the spreadsheet", app: "/app/revenue",
    intro: "Generate straight-line recognition schedules from contract terms, review monthly revenue and deferred balances, and keep a clean record for audit.",
    blocks: [
      { title: "Schedules from contract terms", body: ["Enter a contract's amount, start date and term. CloseClock computes the monthly schedule, handling rounding so the schedule always sums to the contract value."], mock: "chart" },
      { title: "Modifications and rollovers", body: ["Upsells, rollovers and cancellations update the schedule and keep an explanation of what changed."], mock: "ledger" },
    ], cta: "Recognize revenue with confidence", related: ["billing-and-revenue", "billing"] },

  { slug: "financial-data-platform", name: "Financial Data Platform", eyebrow: "ERP Replacement", headline: "The agent-first system of record", early: true,
    intro: "A data lake with accounting logic on top. Records enter as the objects they are (contracts, bills, invoices, leases) and the accounting is derived, so your reports and agents keep full business context.", trusted: true,
    command: { title: "Accounting, engineered", body: "Replace recurring work with flows, keep every dimension on every record, and give agents the context to act. Adopt it module by module, on your timeline." },
    blocks: [
      { title: "Sources, flows, ledgers", body: ["Connect sources, define flows that translate events into accounting, and watch ledgers update with every transaction."], mock: "flow" },
      { title: "Agents with context", body: ["Background agents work from the full financial record, not just what a journal entry retains."], mock: "agent" },
      { title: "Custom ledgers", body: ["Model edge cases like royalties or deposits in a purpose-built subledger."], mock: "ledger" },
    ], cta: "Build on your own data", related: ["agentic-subledgers", "app-studio", "prism"] },

  { slug: "agentic-subledgers", name: "Agentic Subledgers", eyebrow: "ERP Replacement", headline: "Subledgers that run themselves", early: true,
    intro: "Describe a subledger in plain language and let an agent propose the accounts, movements and matching. You approve, and exceptions come to you.",
    blocks: [
      { title: "Describe it. Review it. Run it.", body: ["Turn an edge case into a governed workflow with accounts, movements and controls in minutes."], mock: "ledger" },
      { title: "Policies as workflows", body: ["Hard-coded accounting policies enforce consistency across every entry."], mock: "flow" },
    ], cta: "Request early access", related: ["financial-data-platform", "app-studio"] },

  { slug: "prism", name: "Prism", eyebrow: "Reporting", headline: "Your daily brief from every agent", early: true,
    intro: "Prism collects the items that need a person: exceptions, approvals and questions, and presents them in one prioritized review queue.",
    blocks: [
      { title: "One inbox for finance", body: ["Everything requiring review, ranked by impact and due date."], mock: "runs" },
      { title: "Context at your fingertips", body: ["Open any item and see the supporting data, history and suggested next step."], mock: "ai" },
    ], cta: "See Prism", related: ["app-studio", "analytics-suite"] },

  { slug: "app-studio", name: "App Studio", eyebrow: "Reporting", headline: "Build the finance app you wish existed", early: true,
    intro: "Describe a dashboard or workflow and App Studio builds it on your governed financial data, with the same permissions and audit trail as the rest of the platform.",
    blocks: [
      { title: "From prompt to app", body: ["Spin up secure custom dashboards in a single prompt, then refine them with your team."], mock: "chart" },
      { title: "Governed by default", body: ["Apps inherit access controls and use the same trusted data as your reports."], mock: "comments" },
    ], cta: "Build an app", related: ["prism", "analytics-suite", "closeclock-mcp"] },

  { slug: "analytics-suite", name: "Analytics Suite", eyebrow: "Reporting", headline: "Reporting without a PhD in your ERP", app: "/app/flux",
    intro: "Pivot, filter and add formulas to reports, then put flux analysis and commentary beside the numbers.",
    blocks: [
      { title: "Custom reporting", body: ["Slice by any dimension, add calculated columns and share saved views."], mock: "chart" },
      { title: "Flux and commentary", body: ["Variance detection and AI-drafted commentary built into every report."], mock: "ai" },
    ], cta: "Explore reporting", related: ["variance-analysis", "prism"] },

  { slug: "reports", name: "Reports", eyebrow: "Reporting", headline: "Reports that update themselves",
    intro: "Trial balance, balance sheet and income statement views that refresh as your data changes.",
    blocks: [{ title: "Live statements", body: ["Every number links back to the transactions behind it."], mock: "chart" }], cta: "See reports", related: ["analytics-suite", "variance-analysis"] },

  { slug: "ai-in-closeclock", name: "AI at CloseClock", eyebrow: "Platform", headline: "AI that shows its work",
    intro: "We use AI where it helps, with deterministic math where precision matters, and every AI output is labeled, reviewable and tied to your data.",
    blocks: [
      { title: "Grounded in your numbers", body: ["Models only see the data you've loaded and are instructed to say when it doesn't explain something."], mock: "ai" },
      { title: "Agents with guardrails", body: ["Background agents run on schedules you define, log every action and wait for approval where policy requires it."], mock: "runs" },
      { title: "Credits you can see", body: ["Each AI action uses credits that are tracked in your usage page, with limits by plan."], mock: "chart" },
    ], cta: "See AI in action", related: ["closeclock-mcp", "variance-analysis"] },

  { slug: "closeclock-mcp", name: "CloseClock MCP", eyebrow: "Platform", headline: "Ask your books anything, from any AI tool", early: true,
    intro: "A Model Context Protocol server that lets Claude, ChatGPT and other assistants read your close status, balances and reports, with your permissions.",
    blocks: [
      { title: "Chat with your close", body: ["Ask what's blocking the close, which accounts are unreconciled, or how revenue moved."], mock: "agent" },
      { title: "Read-only to start", body: ["Scoped tokens keep assistants inside the data you choose."], mock: "comments" },
    ], cta: "Request MCP access", related: ["ai-in-closeclock", "app-studio"] },
];
export const productBySlug = (s: string) => products.find((p) => p.slug === s);

export type Solution = { slug: string; name: string; headline: string; intro: string; points: { t: string; d: string }[]; steps: string[]; app: string; faq: { q: string; a: string[] }[] };
export const solutions: Solution[] = [
  { slug: "variance-analysis-software", name: "Variance Analysis Software", headline: "Variance analysis software that explains itself", app: "/app/flux",
    intro: "Spot the movements that matter and get a defensible explanation for each, without a day of copy-paste.",
    points: [{ t: "Threshold-based flagging", d: "Percent and dollar thresholds applied consistently to every account." }, { t: "AI-drafted commentary", d: "First drafts grounded in the numbers, marked for review." }, { t: "Saved reports", d: "Every flux report is stored for audit and rollforward." }, { t: "Any two periods", d: "Month over month, quarter over quarter or year over year." }],
    steps: ["Load two periods of trial balance data", "Set your thresholds", "Review flagged accounts and drafted commentary", "Approve and save"],
    faq: [{ q: "Does the AI invent explanations?", a: ["No. Drafts are generated only from the data you provide and say so when the numbers don't explain a movement."] }, { q: "What file formats can I import?", a: ["CSV with account, prior and current balance columns."] }] },
  { slug: "account-reconciliation-software", name: "Account Reconciliation Software", headline: "Account reconciliation software built for the close", app: "/app/reconciliations",
    intro: "Document every balance, explain every difference and give reviewers what they need in one place.",
    points: [{ t: "Reconciling items", d: "Track timing differences and adjustments with notes." }, { t: "Variance calculation", d: "See the unexplained difference at a glance." }, { t: "Evidence attached", d: "Upload statements and schedules to the account." }, { t: "Review status", d: "Open, in review and reconciled states per account." }],
    steps: ["Add an account and balances", "Record reconciling items", "Attach support", "Certify"],
    faq: [{ q: "Can I reconcile multiple entities?", a: ["Yes. Tag reconciliations by entity and filter by period."] }] },
  { slug: "close-management-software", name: "Close Management Software", headline: "Close management software your team will actually use", app: "/app/close",
    intro: "Replace the spreadsheet with a checklist that has owners, due dates, review steps and an audit trail.",
    points: [{ t: "Period templates", d: "Start every close from a proven template." }, { t: "Owners and due dates", d: "Everyone knows what's theirs and when." }, { t: "Comments and files", d: "Context lives on the task." }, { t: "Progress tracking", d: "See completion by status and category." }],
    steps: ["Create a close period", "Add or import tasks", "Assign owners", "Track to completion"],
    faq: [{ q: "Can I import my existing checklist?", a: ["Yes. Download our CSV template, fill it in and import it."] }] },
  { slug: "bank-reconciliation-software", name: "Bank Reconciliation Software", headline: "Bank reconciliation software that clears the routine", app: "/app/cash",
    intro: "Match bank activity to the ledger automatically and spend your time on the exceptions.",
    points: [{ t: "Rules-based matching", d: "Amount and date-window logic you can inspect." }, { t: "Match rate reporting", d: "Know how much cleared automatically." }, { t: "Exception review", d: "Closest candidates listed for each unmatched line." }, { t: "Saved runs", d: "Every run stored for audit." }],
    steps: ["Upload bank statement CSV", "Upload GL cash activity", "Run matching", "Review exceptions"],
    faq: [{ q: "Do you support live bank feeds?", a: ["Bank-feed connections are on our roadmap. Today you can upload statements as CSV."] }] },
];
export const solutionBySlug = (s: string) => solutions.find((p) => p.slug === s);

export const compares = [
  { slug: "closeclock-vs-floqast", vs: "FloQast", headline: "CloseClock vs. FloQast", intro: "Both tools help teams manage the close. Use this checklist to evaluate any close platform side by side, including ours.",
    rows: [["Close checklist with owners, due dates and review steps", "Included"], ["Account reconciliation with reconciling items", "Included"], ["Flux analysis with AI-drafted commentary", "Included, AI credits tracked"], ["Rules-based cash matching", "Included in the Cash plan"], ["Revenue schedules", "Included in the Billing & Revenue plan"], ["MCP / agent access", "Early access"], ["Published starting price", "From $47 per month"]] },
  { slug: "closeclock-vs-netsuite", vs: "NetSuite", headline: "CloseClock vs. NetSuite", intro: "CloseClock works alongside NetSuite as a close layer. Use this checklist to see where a purpose-built close tool adds the most.",
    rows: [["Purpose-built close checklist", "Included"], ["Flux analysis outside of manual reports", "Included"], ["Cash matching rules", "Included in the Cash plan"], ["Self-serve setup in days", "Yes"], ["Works with your existing ERP", "Yes"], ["Published starting price", "From $47 per month"]] },
  { slug: "closeclock-vs-blackline", vs: "BlackLine", headline: "CloseClock vs. BlackLine", intro: "A framework for comparing modern, AI-assisted close management with long-standing enterprise suites.",
    rows: [["Time to first close", "Days"], ["Reconciliations with thresholds", "Included"], ["AI-drafted flux commentary", "Included"], ["Self-serve start with a payment link", "Yes"], ["Published starting price", "From $47 per month"]] },
];
