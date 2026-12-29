# Forge — Decisions Log: Lomnava Kenkey House

Project: marketing website for Lomnava Kenkey House, Ghanaian eatery, Hogevecht 1, Amsterdam.
Brief: `~/Downloads/lomnava-kenkey-house-prompt.md` (pasted into session 2026-07-18).

## Phase 0 — Recon (2026-07-18)

Existing codebase: fresh `sv create` scaffold (minimal template), no commits yet.

- Runtime/framework: SvelteKit ^2.63.0, Svelte ^5.56.1 with **runes forced on** in `vite.config.ts`
- TypeScript ^6.0.3, `strict: true`
- TailwindCSS ^4.3.0 (v4 CSS-first, `@import 'tailwindcss'` in `src/routes/layout.css`) + forms + typography plugins
- Vite ^8.0.16, `@sveltejs/vite-plugin-svelte` ^7.1.2
- Package manager: npm; scripts: `dev`, `build`, `preview`, `check` (svelte-check), `lint` (prettier+eslint), `format`, `test:e2e` (Playwright)
- Adapter: `@sveltejs/adapter-auto` — **must switch to `@sveltejs/adapter-vercel`** per brief
- No Supabase packages installed yet
- Leftover scaffold cruft to remove: `src/routes/demo/*`, placeholder `+page.svelte`, `src/lib/index.ts`

Latest stable versions (checked via npm, 2026-07-18):

- `@sveltejs/kit` 2.70.0, `svelte` 5.56.6, `tailwindcss` 4.3.3 — installed ranges are current-major, fine
- `@supabase/supabase-js` 2.110.7 (to add)
- `@sveltejs/adapter-vercel` 6.3.4 (to add, replacing adapter-auto)
- `@supabase/ssr` 0.12.3 — not needed for v1 (public reads only); needed in v2 for admin auth

## Decisions fixed by the brief (not up for interview)

| #   | Domain            | Decision                                                                                                                                                      |
| --- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Stack             | SvelteKit + Svelte 5 runes, TS strict, Tailwind v4, Supabase, Vercel adapter — fixed, no deviation                                                            |
| 2   | Scope v1          | Marketing site only: hero, menu, about, location/hours, contact. No ordering.                                                                                 |
| 3   | Extension points  | v2 = order management + admin console. Menu is data-driven from day one.                                                                                      |
| 4   | Data model        | `categories` + `products` tables per brief spec; `orders`/`order_items`/`order_status` sketched only. Prices as `price_cents` integer EUR.                    |
| 5   | Security          | RLS: public read on categories/products; writes restricted to authenticated admin. Env var names only, never values; `.env.example` provided.                 |
| 6   | Module boundaries | `src/lib/types/`, `src/lib/server/db/` (one module per entity, no inline queries in components), `src/lib/components/menu/`; documented in `ARCHITECTURE.md`. |
| 7   | Routes            | `(site)` group public pages; `(admin)` group scaffold + guard only; `api/` documented as v2 surface.                                                          |
| 8   | Quality bar       | WCAG AA, semantic HTML, Lighthouse ≥ 95 perf, mobile-first, JSON-LD `Restaurant`, sitemap + robots, per-page meta.                                            |
| 9   | Migrations        | SQL under `supabase/migrations/` + seed script with realistic Ghanaian menu.                                                                                  |

## Phase 1 — Skills loaded

- **impeccable** (frontend design) — found, will guide all UI work (pending user confirmation in design pass)
- **security-review**, **verify**, **code-review** — found, used at Phase 5 verification
- Looked for but NOT found (no dedicated skill installed): architecture, data/persistence. Brief's own specs cover both adequately.
- **dataviz** — found but not applicable (no charts in scope)

## Phase 2 — Interview answers (2026-07-18)

| #   | Domain      | Question                      | Answer                                                                                                         |
| --- | ----------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------- |
| A   | Design      | Visual direction              | **Warm market-stall**, Impeccable skill guides the build                                                       |
| B   | i18n        | Bilingual EN/NL in v1?        | **Yes — bilingual EN/NL now**                                                                                  |
| C   | Content     | Hours & contact               | **Placeholders** (Tue–Sun 11:00–20:00, closed Mon; phone/WhatsApp/email TODO in one config module)             |
| D   | Database    | Supabase project?             | **"Neon db but I have not created the project yet. Wire it in the code but leave the api keys in env blank."** |
| E   | Photography | (stated default, no question) | Styled placeholders + verified stock imagery, swappable per dish via `image_url`                               |

### Consequences recorded

- **D overrides the brief's fixed Supabase choice → the database is Neon Postgres.**
  - Driver: `@neondatabase/serverless`; env: `DATABASE_URL` (server-only, left blank in `.env.example`).
  - No PostgREST/anon-key public read → the brief's RLS posture is replaced by app-level enforcement: all DB access server-side in `src/lib/server/db/`; v1 code contains reads only; v2 admin writes gated by session auth (Auth.js or Lucia — decided in v2).
  - Migrations live in `db/migrations/` (not `supabase/migrations/`); plain SQL + `db/seed.sql`.
  - Because env is blank, dev fallback is required in practice: when `DATABASE_URL` is unset, menu queries serve typed seed-mirroring data with a server warning.
- **B (bilingual) adjusts the schema**: `categories.name_en/name_nl`; `products.description_en/description_nl`; `products.name` stays single (dish names are proper nouns: kenkey, waakye, kelewele). i18n via `[[lang=locale]]` optional route param — root = EN, `/nl/...` = Dutch; typed dictionaries in `src/lib/i18n/`; hreflang alternates.
- Added `products.is_featured boolean default false` for the home page featured section (admin-manageable in v2).

### Design pass (Impeccable, brand register)

- Register: **brand** · Platform: **web** · Skill: **impeccable** (confirmed by user)
- Mood: "Accra street kitchen at dusk — charcoal smoke, red clay, roasted corn, hand-painted signboard lettering"
- Color strategy: **Committed** — clay-crimson primary (seed hue 20°) carries 30–60% (hero, footer, CTAs, category headers); **pure white bg** (Impeccable bans the cream/sand bg cliché — warmth lives in brand colors, type, imagery); maize-gold accent; white text on saturated fills
- Type: display **Young Serif** (chunky menu-board warmth) + body **Hanken Grotesk** — both off Impeccable's reflex-reject list; self-hosted via Fontsource, subset
- Imagery: real (verified) stock photography of Ghanaian dishes — full-bleed hero; zero-imagery is a ban for food briefs
- Anti-references: template restaurant themes, Ghana-flag palette cliché, cream-bg "warm" default, editorial-magazine affectation

### Security pass (defaults — flagged for plan approval)

- Never logged/exposed: `DATABASE_URL`. Server-only modules; no `PUBLIC_` db env.
- v1 stores/collects **no personal data** (contact = outbound tel/WhatsApp/mailto links; no forms) → no cookie banner needed; lang preference via URL, not cookies. GDPR surface ≈ nil.
- v2 auth decision deferred (Auth.js vs Lucia) — recorded as open question.

## Phase 3 — Plan

See `forge/PLAN.md`. Status: **APPROVED 2026-07-18** ("Approve — start building"), including all four deviations (Neon, bilingual columns, is_featured, white bg).

## Phase 4–5 — Build & verify log (2026-07-18)

User chose "Proceed without pauses" after Phase A review.

| Phase               | Commit        | Verified                                                                                                                                           |
| ------------------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| A — Foundation      | `103a7d0`     | svelte-check 0 errors, lint clean                                                                                                                  |
| B — Data layer      | `8acf1a1`     | svelte-check 0 errors, lint clean                                                                                                                  |
| C — Pages           | `dd87530`     | svelte-check 0 errors, lint clean                                                                                                                  |
| D — SEO & scaffolds | `34befea`     | svelte-check 0 errors, lint clean                                                                                                                  |
| E — Verify          | (this commit) | 6/6 Playwright smoke tests pass (EN+NL render, sold-out badge live from data layer, lang toggle, sitemap, JSON-LD); Vite production build compiles |

Notes recorded during verification:

- **Windows-only limitation:** `adapter-vercel`'s packaging step needs symlink
  permission (Windows Developer Mode). Vite build compiles clean; Vercel deploys
  unaffected. Playwright therefore runs against the dev server locally (documented in
  `playwright.config.ts` + README).
- All 5 stock image URLs HEAD-verified (200, image/jpeg) before use.
- Contrast verified by calculation: ink/white ≈ 12:1, muted/white ≈ 7.8:1, white/clay ≈ 6:1,
  white/clay-deep ≈ 10:1, ink/maize ≈ 7.1:1 — all AA (most AAA).
- Git author was auto-configured (`kay.gyampoh@deerns.com`) — user may want to
  `git config user.email` + amend if that identity is wrong.

## Redesign (2026-12-25 to 2026-12-29)

Asked for: a full analysis, improvements, and an entirely new, modern look. What changed and the
measurements are in [REDESIGN.md](REDESIGN.md). The choices behind it:

| Decision                                                            | Why                                                                                                                                                   |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Painted pages and round plates replace clay red on white            | The old look was the restaurant template PRODUCT.md warns about: a photo with text over it, then cards. The anti-references in PRODUCT.md still hold. |
| Tac One replaces Young Serif                                        | Market signs aren't set in a serif. Tac One comes from West African festival lettering and stays readable when it fills a screen.                     |
| Photos from Wikimedia Commons, on our own server                    | The stock photos showed other dishes. Commons has the right ones, in return for credits, and visitors no longer contact another company's server.     |
| WebP in two sizes, no AVIF                                          | AVIF is smaller but leaves out older phones, or doubles the number of files the owner has to make per dish.                                           |
| A database error hides the menu instead of showing the built-in one | The built-in menu could offer a dish that is sold out. "The menu tells the truth" comes first.                                                        |
| No caching of the menu page                                         | Same reason: sold out has to be true on the next request.                                                                                             |
| Tests use the production build                                      | The Content-Security-Policy blocked a font there that worked fine on the dev server.                                                                  |
| CSS stays a separate file                                           | Putting it in the page was tried and measured: the first paint went from 0.6 to 0.8 seconds.                                                          |
| No steam over the pot                                               | Tried. It muddied the flat colour and the title.                                                                                                      |
| `@tailwindcss/forms` and `@tailwindcss/typography` removed          | Nothing used them: every page is pixel for pixel the same without. Typography was also behind two of the security warnings.                           |
| No major upgrades (SvelteKit 3, TypeScript 7)                       | A change of their own, better not mixed with a redesign. SvelteKit 3 comes first when the admin console is built.                                     |
| Migration numbers: `0003` for admin login, `0004` for ordering      | `0002` is now the dish photos. The docs also disagreed about these numbers.                                                                           |
