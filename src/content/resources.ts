export const posts = [
  { slug: "month-end-close-checklist", title: "The month-end close checklist: 25 tasks every accounting team should own", category: "Month End Close Best Practices", date: "2026-11-04", read: "7 min",
    excerpt: "A practical, ordered list of close tasks, with owners, timing and the controls worth documenting.",
    body: ["A reliable close starts with a reliable list. The best checklists are short on prose and long on specifics: who prepares each task, who reviews it, what evidence proves it was done, and when it is due relative to the last day of the month.", "Group tasks into five phases: pre-close (cutoff and subledger lock), cash, revenue and receivables, expenses and payables, and review. Within each phase, order tasks by dependency, so nothing waits on something that hasn't happened yet.", "Add a control tag to any task that an auditor will ask about. That single habit turns the checklist from a project plan into audit evidence.", "Finally, retire tasks. Every quarter, delete anything nobody can explain. A 40-item list that gets finished beats a 120-item list that gets skimmed."] },
  { slug: "reduce-days-to-close", title: "How to cut three days from your close without adding headcount", category: "Month End Close Best Practices", date: "2026-10-21", read: "6 min",
    excerpt: "Where the days actually go, and the five changes that reliably pull them out.",
    body: ["Most close timelines are dominated by waiting, not working. Reviewers wait on preparers, preparers wait on data, and data waits on someone in another department.", "Start by measuring. Record when each task is completed during one close and sort by finish time. The tail of the distribution is your critical path.", "Then attack in this order: move recurring entries earlier, automate bank matching, review reconciliations continuously rather than at the end, set flux thresholds so only material variances need commentary, and run monitors during the month so surprises surface early.", "None of these needs new people. They need a system where the work and the review live in the same place."] },
  { slug: "flux-analysis-guide", title: "Flux analysis that your CFO will actually read", category: "AI & Accounting", date: "2026-10-02", read: "8 min",
    excerpt: "Thresholds, structure and the one-sentence rule for variance commentary.",
    body: ["Flux commentary fails when it restates the numbers. 'Revenue increased 12%' is not an explanation; it is a headline.", "Good commentary follows a pattern: the driver, the evidence, and whether it is expected to recur. 'Revenue rose $240K (12%) because three annual contracts signed in September began recognition; expected to continue through Q2.'", "Set both a percentage and a dollar threshold. A 40% swing on a $2,000 account is noise; a 3% swing on a $4M account is not.", "AI is useful here for first drafts, as long as it works from the data you supply and flags what it cannot explain. The reviewer's job is to confirm the driver, not to write the sentence."] },
  { slug: "ai-mandate-for-finance", title: "Writing an AI policy for the finance team", category: "AI & Accounting", date: "2026-09-18", read: "5 min",
    excerpt: "A short framework for deciding where AI belongs in accounting, and where it does not.",
    body: ["Start with a principle: use deterministic logic wherever the answer must be exact, and AI wherever judgment, language or pattern recognition helps.", "That puts arithmetic, matching on exact keys and rounding firmly in code, and drafting, classification suggestions and summarization in the AI column.", "Require human approval for anything that changes the books. Log every AI output with the data it saw. Track usage so you can see where it saves time.", "Review the policy each quarter; the tools change quickly."] },
  { slug: "ipo-readiness-close", title: "IPO readiness starts with the close", category: "IPO Readiness", date: "2026-09-02", read: "6 min",
    excerpt: "Why public-company readiness is mostly a documentation problem, and how to start early.",
    body: ["Public-company reporting compresses timelines and raises the bar on evidence. The close is where both show up first.", "Teams that prepare well do three things: document controls inside the close, shorten the close to leave room for review, and make every number traceable to its source.", "Doing that before an S-1 is far cheaper than after."] },
  { slug: "engineering-reconciliation-engine", title: "Inside our matching engine: why we keep the math deterministic", category: "Engineering", date: "2026-08-14", read: "9 min",
    excerpt: "How we designed cash matching so every match is explainable, repeatable and fast.",
    body: ["Our matching engine pairs bank lines to ledger lines in passes: exact amount and date, then amount within a date window, then grouped candidates.", "Each pass is deterministic and order-stable, so the same inputs always produce the same output, which is a requirement when auditors ask why a line matched.", "We compute amounts in integer cents to avoid floating-point drift, and every match records the rule that produced it.", "AI only enters afterward, to suggest rules for what's left. It never changes a match that the deterministic passes already made."] },
];
export const postBySlug = (s: string) => posts.find((p) => p.slug === s);

export const glossary: { term: string; def: string }[] = [
  ["Accrual", "An expense or revenue recorded when it is incurred or earned, regardless of when cash changes hands."],
  ["Accounts payable (AP)", "Amounts a company owes suppliers for goods or services received but not yet paid."],
  ["Accounts receivable (AR)", "Amounts customers owe a company for goods or services delivered but not yet paid."],
  ["Amortization", "The gradual expensing of an intangible asset or prepaid cost over its useful life."],
  ["ASC 606", "The accounting standard that governs how companies recognize revenue from contracts with customers."],
  ["Balance sheet", "A statement of assets, liabilities and equity at a point in time."],
  ["Bank reconciliation", "Comparing a company's cash records to its bank statement and explaining differences."],
  ["Chart of accounts", "The structured list of accounts a company uses to record transactions."],
  ["Close checklist", "The ordered list of tasks, owners and due dates for completing a period-end close."],
  ["Deferred revenue", "Cash received for goods or services not yet delivered; recorded as a liability."],
  ["Depreciation", "The allocation of a tangible asset's cost over its useful life."],
  ["Flux analysis", "Comparing balances across periods to identify and explain significant changes."],
  ["General ledger (GL)", "The master record of all financial transactions, organized by account."],
  ["Intercompany transaction", "A transaction between two entities within the same corporate group."],
  ["Journal entry", "A record of a transaction as equal debits and credits to accounts."],
  ["Materiality", "The threshold above which an error or omission could influence a reader's decisions."],
  ["Month-end close", "The process of finalizing accounting records for a month."],
  ["Prepaid expense", "A payment made in advance for goods or services, recorded as an asset until used."],
  ["Reconciliation", "Comparing two sets of records to confirm they agree and explaining differences."],
  ["Revenue recognition", "The process of recording revenue when it has been earned."],
  ["SOX controls", "Internal controls over financial reporting required for US public companies."],
  ["Standalone selling price (SSP)", "The price at which a company would sell a distinct good or service separately."],
  ["Subledger", "A detailed record supporting a general ledger control account, such as AR or fixed assets."],
  ["Trial balance", "A list of all GL account balances used to verify that debits equal credits."],
  ["Variance", "The difference between two figures, such as actual versus budget or current versus prior period."],
].map(([term, def]) => ({ term, def }));

export const templates = [
  { slug: "month-end-close-checklist", name: "Month-end close checklist", desc: "25 tasks with owners, categories and relative due dates.", header: ["task", "category", "assignee", "due_day", "notes"],
    rows: [["Confirm all bank statements received", "Cash", "Staff Accountant", "1", "Download from each bank portal"], ["Post payroll accrual", "Payroll", "Senior Accountant", "2", ""], ["Reconcile operating cash", "Cash", "Staff Accountant", "3", ""], ["Reconcile credit card accounts", "Cash", "Staff Accountant", "3", ""], ["Review AR aging", "Revenue", "AR Specialist", "3", ""], ["Post depreciation", "Fixed Assets", "Senior Accountant", "4", ""], ["Amortize prepaid expenses", "Expenses", "Senior Accountant", "4", ""], ["Record accrued expenses", "Expenses", "Senior Accountant", "4", ""], ["Book revenue recognition entries", "Revenue", "Revenue Accountant", "4", ""], ["Reconcile intercompany balances", "Consolidation", "Controller", "5", ""], ["Run flux analysis", "Reporting", "Controller", "5", "Thresholds: 10% and $5,000"], ["Review trial balance", "Reporting", "Controller", "6", ""], ["Controller sign-off", "Review", "Controller", "7", ""], ["CFO review", "Review", "CFO", "8", ""]] },
  { slug: "bank-reconciliation", name: "Bank reconciliation template", desc: "Starter layout for bank vs. GL cash with reconciling items.", header: ["date", "description", "amount", "source"], rows: [["2026-11-03", "ACH credit Stripe payout", "12480.00", "bank"], ["2026-11-05", "Check 4412 office lease", "-8250.00", "bank"], ["2026-11-03", "Stripe payout - Oct", "12480.00", "gl"], ["2026-11-04", "Office lease - Nov", "-8250.00", "gl"]] },
  { slug: "flux-analysis", name: "Flux analysis template", desc: "Account, prior and current balances ready to import into CloseClock.", header: ["account", "prior", "current"], rows: [["Revenue", "512000", "566400"], ["Cost of revenue", "164000", "171200"], ["Marketing", "271000", "355200"], ["Payroll", "398000", "402000"], ["Software", "36000", "52800"]] },
  { slug: "revenue-schedule", name: "Revenue schedule template", desc: "Contract list for revenue recognition schedules.", header: ["customer", "description", "total_amount", "start_date", "months"], rows: [["Acme Co", "Annual platform subscription", "12000", "2026-01-01", "12"], ["Globex", "24-month license", "48000", "2026-03-01", "24"]] },
  { slug: "transaction-monitor-input", name: "Transaction monitor input", desc: "Transaction export format for monitoring rules.", header: ["date", "vendor", "amount", "memo"], rows: [["2026-11-01", "AWS", "1904.73", "Cloud hosting"], ["2026-11-01", "AWS", "1904.73", "Cloud hosting"], ["2026-11-07", "Consulting LLC", "25000", ""], ["2026-11-08", "Office Depot", "142.18", "Supplies"]] },
];
export const jobs = [
  { title: "Senior Full-Stack Engineer, Close Platform", team: "Engineering", loc: "Remote (US/EU)" },
  { title: "Accounting Domain Expert", team: "Product", loc: "Remote (US)" },
  { title: "Product Designer", team: "Design", loc: "Remote" },
  { title: "Customer Success Manager", team: "Customer", loc: "Remote (US)" },
  { title: "Account Executive, Mid-Market", team: "Sales", loc: "Remote (US)" },
];
export const careersBoard = [
  { title: "Controller", company: "Series B SaaS", loc: "Remote", level: "Leadership" },
  { title: "Senior Accountant", company: "Fintech", loc: "New York, NY", level: "Mid-senior" },
  { title: "Revenue Accountant", company: "Infrastructure software", loc: "Remote", level: "Mid" },
  { title: "Technical Accounting Manager", company: "Healthcare technology", loc: "Austin, TX", level: "Senior" },
  { title: "Finance Systems Analyst", company: "Marketplace", loc: "Remote", level: "Mid" },
  { title: "Staff Accountant", company: "Consumer subscription", loc: "Chicago, IL", level: "Entry" },
];
export const integrations = {
  erp: ["NetSuite", "QuickBooks Online", "Xero", "Sage Intacct", "Microsoft Dynamics", "SAP Business One", "Oracle Fusion", "Workday"],
  payments: ["Stripe", "Ramp", "Brex", "Mercury", "Bill.com", "Gusto", "Rippling", "PayPal"],
  data: ["Salesforce", "HubSpot", "Snowflake", "BigQuery", "Google Drive", "Slack", "Claude", "ChatGPT"],
  banks: ["Chase", "Bank of America", "Wells Fargo", "Citi", "Silicon Valley Bank", "Mercury", "Brex Cash", "Capital One", "PNC", "US Bank", "HSBC", "Barclays"],
};
