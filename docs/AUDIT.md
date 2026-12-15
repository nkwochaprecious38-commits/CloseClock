# Reference audit & implementation checklist (numeric.io → CloseClock)

**Inspected (publicly):** home, pricing, product/close, product/reconcile, product/ai, customer-stories, about, integrations, schedule-demo, plus the full navigation and footer link inventory (56 internal routes discovered from the homepage). Screenshots taken at 1440px and 390px. Not accessible: the authenticated product app (not bypassed); player.vimeo/analytics hosts were blocked, so hero videos weren't inspected.

## Design system extracted
- Purple `#7036ff` (hero, outcome, accents), ink `#080707`, cream `#faf8f5` cards, olive `#6d7242` testimonial band, lavender gradient section, radius 0.375rem, 2px/1px hairline borders.
- Display: light, uppercase, flared serif (Arizona Flare → Newsreader 300); body: Booton → Hanken Grotesk. H1 clamp 3 → 5.25rem; fluid site margin 1 → 3.5rem; container 90rem.
- Black pill-less rectangular buttons (h 40px), outlined secondary, sticky purple header on home / white elsewhere, mega-menu panels, black footer with 5 columns and giant wordmark.

## Homepage section order (reproduced 1:1)
1 Hero + announcement pill + email CTA · 2 Logo marquee with "Case Study" chips · 3 Products (5-card 3+2 grid) · 4 "Build once, automate forever" lavender band · 5 "Built for the builders" dark band, 4 cards · 6 "The outcome" purple bento stats · 7 FAQ accordion (5) · 8 CTA band · 9 Footer.

## Page inventory
| Reference route | CloseClock route | Status |
|---|---|---|
| / | / | ✅ |
| /pricing | /pricing | ✅ (ERP card + 3 priced modules, quotes, FAQ) |
| /product/* (close, close-management, reconcile, variance-analysis, transaction-monitors, cash-management, cash-matching, journal-entry-automation, billing-and-revenue, billing, revenue-recognition, agentic-subledgers, prism, app-studio, analytics-suite, reports, ai-in-numeric, numeric-mcp) | /product/* (same slugs, `numeric` → `closeclock`) | ✅ marketing; app workflows only where noted in README |
| /financial-data-platform | /financial-data-platform | ✅ |
| /solutions/* (4) | same | ✅ |
| /compare/* (3) | same | ✅ (neutral checklist; no unverifiable competitor claims) |
| /customer-stories, /cases/* | same (6 sample stories) | ✅ |
| /about, /careers, /partners, /partner-advisory-board-page | same | ✅ |
| /integrations, /bank-integrations | same | ✅ |
| /templates, /blog, /accounting-glossary, /accounting-careers-board, /podcast, /newsletter, /finance-engineer-*, /claude-skills-library, /ebooks/* | same | ✅ |
| /schedule-demo, /legal/* | same (+ /contact) | ✅ |
| Sign in / app | /login, /signup, /forgot-password, /reset-password, /app/** | ✅ |

## Test results
- `tsc --noEmit` clean; `next build` OK (77 static pages).
- `src/lib/calc.ts` unit checks (rounding to the cent, year-rollover, flux thresholds, reconciliation, matching, monitors) pass.
- Migration + RLS verified on a local Postgres 16 with stubbed Supabase auth/storage: user isolation, no self-granting of entitlements, usage history immutable, profile/free-tier trigger.
- Live Supabase auth verified in a browser (Playwright): sign-up with auto-confirm, redirect to billing for selected plan, login, logout, protected-route redirect, module gating, Stripe link carries `client_reference_id`.
- **Not verified live (blocked on credentials):** table-backed workflows on the real Supabase project (migration must be run by the owner), Stripe webhook delivery, Gemini calls.
