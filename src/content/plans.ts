export type PlanId = "close" | "cash" | "billing";
export const plans: { id: PlanId; name: string; price: number; blurb: string; link: string | undefined; credits: number; modules: string[]; features: string[] }[] = [
  { id: "close", name: "Close Management & Analytics", price: 47, credits: 200, blurb: "Run the month-end close from one place.", link: process.env.NEXT_PUBLIC_STRIPE_LINK_CLOSE,
    modules: ["close", "reconciliations", "flux", "monitors"],
    features: ["Purpose-built project management for month-end", "Account reconciliation with reconciling items", "Transaction monitors for ongoing review", "Flux analysis with AI-drafted commentary", "Review notes, comments and attachments", "200 AI credits per month"] },
  { id: "cash", name: "Cash Management", price: 57, credits: 400, blurb: "Match the bank to the ledger, automatically.", link: process.env.NEXT_PUBLIC_STRIPE_LINK_CASH,
    modules: ["cash", "monitors"],
    features: ["Rules-based cash matching (amount + date window)", "Match-rate reporting and saved runs", "Exception review with closest candidates", "Transaction monitors", "CSV bank statement import", "400 AI credits per month"] },
  { id: "billing", name: "Billing & Revenue", price: 97, credits: 1000, blurb: "Contracts to revenue schedules in minutes.", link: process.env.NEXT_PUBLIC_STRIPE_LINK_BILLING,
    modules: ["revenue", "monitors"],
    features: ["Contract records and revenue schedules", "Straight-line ASC 606 recognition with exact rounding", "Deferred revenue roll-forward by month", "Schedule export to CSV", "Transaction monitors", "1,000 AI credits per month"] },
];
export const FREE_CREDITS = 10;
export const FREE_MODULES = ["close"]; // free tier: checklist only
export const moduleLabels: Record<string, string> = { close: "Close checklist", reconciliations: "Account reconciliation", flux: "Flux analysis", monitors: "Transaction monitors", cash: "Cash matching", revenue: "Revenue schedules" };
export const pricingFaq = [
  { q: "Can I buy each product separately?", a: ["Yes. Close Management & Analytics, Cash Management and Billing & Revenue are separate monthly plans. You can add or cancel a module at any time."] },
  { q: "How does pricing work?", a: ["Each module is a flat monthly price: $47 for Close Management & Analytics, $57 for Cash Management and $97 for Billing & Revenue. Each plan includes a monthly allowance of AI credits."] },
  { q: "What if I only need one of these products right now?", a: ["Start with the one that solves your biggest problem. Because every module uses the same workspace, adding another later takes a minute."] },
  { q: "Can I use CloseClock if I already have an ERP?", a: ["Yes. CloseClock is designed to sit beside NetSuite, Sage Intacct, QuickBooks and others. Import CSV exports today; live connectors are on the roadmap."] },
  { q: "Is there a free tier?", a: ["Every account includes the close checklist and 10 AI credits so you can try the workflow before you pay."] },
  { q: "Are implementation and onboarding fees included?", a: ["There are no setup fees for the self-serve plans. For ERP Replacement and custom rollouts, schedule a demo and we'll scope it with you."] },
];
