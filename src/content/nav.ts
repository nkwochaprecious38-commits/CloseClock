export type NavLink = { label: string; href: string; badge?: string };
export type NavGroup = { title: string; links: NavLink[] };

export const productMenu: NavGroup[] = [
  { title: "Close Management", links: [
    { label: "Close Product Overview", href: "/product/close" },
    { label: "Close Checklist", href: "/product/close-management" },
    { label: "Account Reconciliation", href: "/product/reconcile" },
    { label: "Flux Analysis", href: "/product/variance-analysis" },
    { label: "Transaction Monitors", href: "/product/transaction-monitors" },
  ]},
  { title: "Platform", links: [
    { label: "AI at CloseClock", href: "/product/ai-in-closeclock" },
    { label: "CloseClock MCP", href: "/product/closeclock-mcp" },
    { label: "Integrations", href: "/integrations" },
  ]},
  { title: "Cash Management", links: [
    { label: "Cash Product Overview", href: "/product/cash-management" },
    { label: "Cash Matching", href: "/product/cash-matching" },
    { label: "JE Automation", href: "/product/journal-entry-automation" },
    { label: "Bank Integrations", href: "/bank-integrations" },
  ]},
  { title: "Billing & Revenue", links: [
    { label: "O2C Product Overview", href: "/product/billing-and-revenue", badge: "New" },
    { label: "Billing", href: "/product/billing" },
    { label: "Revenue Recognition", href: "/product/revenue-recognition" },
  ]},
  { title: "ERP Replacement", links: [
    { label: "ERP Replacement Overview", href: "/financial-data-platform", badge: "New" },
    { label: "Agentic Subledgers", href: "/product/agentic-subledgers" },
  ]},
  { title: "Reporting", links: [
    { label: "Prism", href: "/product/prism" },
    { label: "App Studio", href: "/product/app-studio" },
    { label: "Analytics Suite", href: "/product/analytics-suite" },
  ]},
];

export const learningMenu = {
  types: [
    { label: "Templates", href: "/templates" },
    { label: "Customer Stories", href: "/customer-stories" },
    { label: "Blog", href: "/blog" },
    { label: "Accounting Glossary", href: "/accounting-glossary" },
    { label: "Accounting Careers Board", href: "/accounting-careers-board" },
    { label: "Podcast", href: "/podcast" },
    { label: "Finance Engineer Newsletter", href: "/finance-engineer-newsletter" },
  ],
  topics: [
    { label: "Month End Close Best Practices", href: "/blog" },
    { label: "AI & Accounting", href: "/blog" },
    { label: "IPO Readiness", href: "/blog" },
  ],
  featured: [
    { kind: "Newspaper", label: "The CloseClock Times", href: "/ebooks/the-closeclock-times" },
    { kind: "Ebook", label: "Mastering the Month-End Close", href: "/ebooks/mastering-the-month-end-close" },
    { kind: "Guide", label: "AI Mandate Playbook", href: "/ebooks/ai-mandate-playbook", badge: "New" },
    { kind: "Course", label: "Finance Engineer Course", href: "/finance-engineer-course", badge: "CPE" },
  ],
};
export const partnersMenu: NavLink[] = [
  { label: "About Partners", href: "/partners" },
  { label: "Become a Partner", href: "/partners#apply" },
  { label: "Partnership Advisory Board", href: "/partner-advisory-board-page" },
];
export const companyMenu: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Engineering Blog", href: "/blog?category=Engineering" },
];

export const footerCols: NavGroup[] = [
  { title: "Platform", links: [
    { label: "Financial Data Platform", href: "/financial-data-platform" },
    { label: "Billing & Revenue Recognition", href: "/product/billing-and-revenue" },
    { label: "Close Management", href: "/product/close" },
    { label: "Flux Analysis", href: "/product/variance-analysis" },
    { label: "Transaction Monitors", href: "/product/transaction-monitors" },
    { label: "Reporting", href: "/product/analytics-suite" },
    { label: "Cash Management", href: "/product/cash-management" },
  ]},
  { title: "Company", links: [
    { label: "Customers", href: "/customer-stories" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Partners", href: "/partners" },
    { label: "Careers", href: "/careers" },
    { label: "Engineering Blog", href: "/blog?category=Engineering" },
  ]},
  { title: "Learning Center", links: [
    { label: "Claude Skills Library", href: "/claude-skills-library" },
    { label: "Templates", href: "/templates" },
    { label: "Blog", href: "/blog" },
    { label: "Podcast", href: "/podcast" },
    { label: "Accounting Glossary", href: "/accounting-glossary" },
    { label: "Newsletter", href: "/newsletter" },
    { label: "Finance Engineer Newsletter", href: "/finance-engineer-newsletter" },
    { label: "Accounting Careers Board", href: "/accounting-careers-board" },
    { label: "Finance Engineer Cup", href: "/finance-engineer-cup" },
  ]},
  { title: "Solutions", links: [
    { label: "Variance Analysis Software", href: "/solutions/variance-analysis-software" },
    { label: "Reconciliation Software", href: "/solutions/account-reconciliation-software" },
    { label: "Close Management Software", href: "/solutions/close-management-software" },
    { label: "Bank Reconciliation Software", href: "/solutions/bank-reconciliation-software" },
  ]},
  { title: "Compare", links: [
    { label: "CloseClock vs. FloQast", href: "/compare/closeclock-vs-floqast" },
    { label: "CloseClock vs. NetSuite", href: "/compare/closeclock-vs-netsuite" },
    { label: "CloseClock vs. BlackLine", href: "/compare/closeclock-vs-blackline" },
  ]},
];
