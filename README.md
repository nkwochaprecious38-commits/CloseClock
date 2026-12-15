# CloseClock

The close platform for finance teams: month-end close management, reconciliations, flux analysis with AI-drafted commentary, transaction monitors, cash matching and revenue schedules, plus a full marketing site. Built with **Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Supabase · Stripe Payment Links · Gemini**.

The public site reproduces the page structure, section order, colour system, typography hierarchy and responsive behaviour of the reference site (numeric.io), with original branding and copy. See `docs/AUDIT.md` for the audit and checklist.

## 1. Run locally

```bash
cp .env.example .env.local     # fill in the values (see below)
npm install
npm run dev                    # http://localhost:3000
```

## 2. Required one-time setup

### a) Database (Supabase)
Open **Supabase → SQL Editor** and run `supabase/migrations/001_init.sql` once. It creates all tables, Row Level Security policies, the new-user trigger (profile + welcome notification) and the private `cc_documents` storage bucket (all tables are prefixed `cc_` to avoid collisions with other schemas in a shared Supabase project). **The app's data features will not work until this has been run.**
Also in **Authentication → URL Configuration** add your site URL and `https://YOUR-DOMAIN/auth/callback` to the redirect allow-list.

### b) Payments (Stripe)
- The three Payment Links ($47 Close Management & Analytics, $57 Cash Management, $97 Billing & Revenue) are configured through `NEXT_PUBLIC_STRIPE_LINK_*`. The prices are shown as **monthly**; confirm the links are set up as monthly subscriptions in Stripe (if they are one-time payments, the webhook grants 31 days of access).
- The app appends `client_reference_id=<user id>` and `prefilled_email` to the link so that a payment can be tied to the account.
- **Access is never granted from a redirect.** Create a webhook endpoint in Stripe → Developers → Webhooks pointing to `https://YOUR-DOMAIN/api/stripe/webhook` with events `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `customer.subscription.updated`, `customer.subscription.deleted`. Copy the signing secret into `STRIPE_WEBHOOK_SECRET` and set `SUPABASE_SERVICE_ROLE_KEY` (server only). The handler verifies the Stripe signature, requires `payment_status=paid`, maps the amount to a plan and writes the `entitlements` row.
- Trusted manual fallback: an admin can grant access in the Supabase SQL editor: `insert into cc_entitlements (user_id, plan, status) values ('<uid>','close','active');`

### c) AI (Gemini)
Set `GEMINI_API_KEY` (server only). Flux commentary calls Gemini with a JSON response schema, validates the output with zod, charges one credit per account explained, and refuses when credits are exhausted. Without a key the endpoint returns a clear "not configured" error: nothing is faked.

## 3. Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | client + server | Supabase project |
| `SUPABASE_SERVICE_ROLE_KEY` | server only | Stripe webhook writes entitlements |
| `NEXT_PUBLIC_SITE_URL` | client + server | Auth redirects, sitemap |
| `NEXT_PUBLIC_STRIPE_LINK_CLOSE / CASH / BILLING` | client | Payment Links |
| `STRIPE_WEBHOOK_SECRET` | server only | Verify webhook signatures |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | server only | AI features |

Never commit `.env.local`. Only the anon key and payment-link URLs are safe to expose.

## 4. Deploy to Hostinger (Node.js)
1. hPanel → **Websites → Add website → Node.js Apps** (Business/Cloud plans) and import this GitHub repo. Framework: **Next.js**. Node **20+**.
2. Build command: `npm install && npm run build`. Start command: `npm run start` (listens on `$PORT`).
3. Add every variable from the table above under **Environment variables**, then deploy.
4. Point your domain, set `NEXT_PUBLIC_SITE_URL`, update Supabase redirect URLs and the Stripe webhook URL to the live domain.

(The project also deploys unchanged to Vercel: import the repo, add the same variables.)

## 5. What's implemented

**Public site (77 static routes):** home (hero, logo strip, products grid, build-once, builders, outcome, FAQ, CTA), 18 product pages from one template, 4 solutions, 3 comparisons, pricing, 6 customer stories, about, careers, partners, integrations, bank integrations, templates (real CSV downloads), blog (6 posts), glossary (25 terms), careers board, resource/newsletter pages, demo/contact forms (persisted to Supabase), legal, mega-menu header, mobile drawer, 5-column footer.

**Application (`/app`):** auth (sign-up, login, logout, password recovery), protected routes via middleware, close checklist (periods, tasks, CSV import, comments, file uploads to Supabase Storage), account reconciliation (items, variance, certify, support upload), flux analysis (CSV, thresholds, chart, AI drafts, saved reports, export), transaction monitors (5 rule types, runs), cash matching (two-pass deterministic matcher, exceptions, saved runs, export), revenue schedules (cent-exact straight-line schedules, roll-forward chart), notifications, settings, usage & credits, billing with plan gating.

All money math is deterministic, in integer cents (`src/lib/calc.ts`). AI is used only for language (flux commentary).

## 6. Known limitations (honest list)
- **Marketing pages for ERP Replacement, Agentic Subledgers, Prism, App Studio, CloseClock MCP, Billing (invoicing) and JE Automation are marked "Early access" and have no backing application workflow yet.**
- Live ERP/bank connectors are not built; data comes in by CSV. Integration pages say so.
- Customer names, quotes and metrics are **sample placeholders** (flagged on-page and in `src/content/customers.ts`); replace before launch. Reference-site customers' logos/quotes were deliberately not reused.
- Brand fonts of the reference (Arizona Flare, Booton) are proprietary; Newsreader and Hanken Grotesk are the closest open substitutes.
- Illustrations are original CSS/SVG recreations, not copies of the reference's product screenshots.
- Legal pages are templates and need counsel review.
