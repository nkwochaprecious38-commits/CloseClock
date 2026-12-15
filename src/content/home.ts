import type { MockKey } from "@/components/mocks/Mocks";
export const productCards: { title: string; sub: string; href: string; mock?: MockKey; bullets: string[] }[] = [
  { title: "Close Management", sub: "Compress time to close", href: "/product/close", mock: "checklist", bullets: [
    "Catch anomalies before the close starts with transaction monitors.",
    "Coordinate people and agents from one shared close checklist.",
    "Reconcile the balance sheet automatically and review only the exceptions." ] },
  { title: "Flux & Custom Reporting", sub: "Drive business decisions", href: "/product/variance-analysis", mock: "chart", bullets: [
    "Pivot, filter and add formulas to reports without learning your ERP's query language.",
    "Run flux analysis that pulls in detail from payroll, your CRM and more.",
    "Ask questions in chat and get answers in seconds through CloseClock MCP." ] },
  { title: "Cash Management", sub: "Every transaction, matched", href: "/product/cash-management", mock: "match", bullets: [
    "Write matching rules on any field: memo, amount, date window and more.",
    "Raise your match rate every month with suggestions from AI agents.",
    "Book inter-company transfers and routine cash movements back to your ERP." ] },
  { title: "ERP Replacement", sub: "Reduce recurring work to near zero", href: "/financial-data-platform", mock: "flow", bullets: [
    "Replace recurring journal entries with flows and handle only the exceptions.",
    "Adapt the platform to your policies, context and reporting needs.",
    "Build custom agents and internal apps on top of your financial data.",
    "Report with full context (project, department, SKU, location) with every dimension preserved." ] },
  { title: "Billing & Revenue", sub: "Bill and recognize revenue for complex pricing models", href: "/product/billing-and-revenue", mock: "ledger", bullets: [
    "Match usage events to contract terms for usage-based billing and revenue.",
    "Stay ASC 606 compliant through upsells, rollovers and contract modifications.",
    "Send invoices on autopilot with a built-in billing engine." ] },
];
export const builders: { title: string; text: string; href: string; mock: MockKey }[] = [
  { title: "MCP", text: "Reach CloseClock directly from Claude, ChatGPT or any MCP-compatible AI tool.", href: "/product/closeclock-mcp", mock: "agent" },
  { title: "App Studio", text: "Spin up secure custom dashboards and internal apps from a single prompt.", href: "/product/app-studio", mock: "chart" },
  { title: "Agent Builder", text: "Hand background work to agents, like chasing overdue invoices.", href: "/product/ai-in-closeclock", mock: "runs" },
  { title: "Custom Ledgers", text: "Model a subledger for the edge cases that are unique to your company.", href: "/product/agentic-subledgers", mock: "ledger" },
];
export const stats = [
  { v: "33%", l: "Reduction in close timeline", c: "Halden" },
  { v: "3x", l: "Increase in team output", c: "Brightwell" },
  { v: "22%", l: "Reduction in close timeline", c: "Orbital" },
  { v: "2", l: "FTEs worth of billing and revenue work removed", c: "Lumen" },
  { v: "80%", l: "Flux first drafts written by AI", c: "Fieldstone" },
];
export const homeFaq = [
  { q: "Can I use CloseClock with my current ERP?", a: ["Yes. CloseClock sits alongside NetSuite, Sage Intacct, QuickBooks and other ERPs, so you can run your close, reconciliations, flux analysis and reporting here while your ERP stays the system of record.", "When you want deeper automation, you can adopt our ERP replacement track module by module. Agentic subledgers and App Studio are part of that track and are in early access."] },
  { q: "How is the Financial Data Platform different from an ERP?", a: ["An ERP is built around posting journal entries so accountants can produce statements. The Financial Data Platform stores the full financial record (contracts, bills, invoices, leases) and derives the accounting from it, so business context and accounting live in one place.", "That means accounting can be automated, reports can be cut on any dimension, and your agents work from a context-rich foundation instead of stitched-together spreadsheets."] },
  { q: "What if I'm not ready to replace my ERP?", a: ["You don't have to. CloseClock learns where your accounting pain is sharpest and solves that first.", "Most teams start with Close Management or Billing & Revenue. From there we earn the right to take on deeper problems, on your timeline."] },
  { q: "How do I figure out which products are right for my team?", a: ["If your goal is to shorten the close so your team can focus on strategic work, Close Management and Cash Management are the best place to start. If you have usage-based revenue, Billing & Revenue is built for complex models.", "Book a demo and we'll map your current process to the modules that make the biggest difference."] },
  { q: "Does the Financial Data Platform still have journal entries?", a: ["Yes, but they are derived automatically instead of posted by hand.", "Records enter CloseClock as the object itself (a contract, bill, invoice or lease) and the system translates them into debits and credits. Your reporting and agents are not limited to what a journal entry retains, and you can still share financials with auditors the way you would from an ERP."] },
];
