# Forge Plan — Lomnava Kenkey House

Marketing website for Lomnava Kenkey House, Ghanaian eatery at Hogevecht 1, Amsterdam (Amsterdam-Zuidoost).
Every point below reflects a decision in `forge/DECISIONS.md`. Status: **awaiting approval**.

## ⚠ Deviations from the original brief (need your sign-off)

1. **Database is Neon Postgres, not Supabase** — per your interview answer ("neon db… wire it in the code but leave the api keys in env blank"). Consequences:
   - `@neondatabase/serverless` driver, single `DATABASE_URL` env var (server-only, blank in `.env.example`).
   - The brief's Supabase RLS posture ("public read via anon key, admin write via auth role") cannot exist on Neon — there is no public API layer. Replacement posture: **all DB access is server-side**; v1 ships read-only query modules; v2 admin writes will be gated by session auth (Auth.js or Lucia, decided in v2). Optional: real Postgres RLS can be added later if we ever split DB roles.
   - Migrations live in `db/migrations/` instead of `supabase/migrations/`.
   - Since env stays blank, the menu falls back to typed seed-mirroring data when `DATABASE_URL` is unset (with a server console warning), so the site runs before the Neon project exists.
2. **Bilingual schema columns** — you chose EN/NL in v1, so: `categories.name_en/name_nl`, `products.description_en/description_nl`. `products.name` stays a single column (dish names are proper nouns).
3. **`products.is_featured`** column added (home page "featured dishes", admin-toggleable in v2).
4. **No cream background** — you picked "warm market-stall… on warm cream", but the Impeccable design skill hard-bans the cream/sand body background as the saturated AI default. The warmth is carried instead by a committed clay-red primary, maize-gold accent, chunky typography, and food photography on a pure-white base. Same feeling, stronger execution.

## 1. Data model (Neon Postgres)

`db/migrations/0001_init.sql` (+ `db/seed.sql`, `db/README.md` with Neon setup steps):

```sql
create table categories (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,
  name_en    text not null,
  name_nl    text not null,
  sort_order int  not null default 0
);

create table products (
  id             uuid primary key default gen_random_uuid(),
  category_id    uuid not null references categories(id) on delete restrict,
  slug           text not null unique,
  name           text not null,            -- proper noun: Kenkey, Waakye, Kelewele…
  description_en text not null,
  description_nl text not null,
  price_cents    int  not null check (price_cents > 0),  -- EUR
  image_url      text,
  is_available   boolean not null default true,
  is_featured    boolean not null default false,
  sort_order     int  not null default 0,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
-- + trigger to keep updated_at fresh
```

**v2 sketch (documented in ARCHITECTURE.md, NOT created):**
`order_status` enum `('received','preparing','ready','completed','cancelled')` · `orders` (id, status, customer_name, customer_phone, note, total_cents, created_at, updated_at) · `order_items` (id, order_id fk cascade, product_id fk restrict, quantity, unit_price_cents — price snapshot at order time).

**Access posture:** `DATABASE_URL` is server-only and never logged. v1 code exposes exactly two read paths (menu, featured). No public write surface exists. Seed menu: Kenkey with fried fish & shito, Banku with grilled tilapia, Waakye, Jollof, Kelewele, Red Red, Sobolo, plus drinks — realistic placeholder prices.

## 2. Route architecture

```
src/routes/
├── (site)/[[lang=locale]]/          # root = EN, /nl/... = Dutch
│   ├── +layout.svelte               # header, footer, lang toggle, skip link
│   ├── +layout.server.ts            # resolves lang → page data
│   ├── +page.svelte / +page.server.ts        # home: hero, featured dishes, hours, map link
│   ├── menu/+page.svelte / +page.server.ts   # grouped by category, sold-out badge
│   ├── about/+page.svelte
│   └── contact/+page.svelte
├── (admin)/admin/+layout.server.ts  # v2 scaffold: auth guard only → 404/redirect today
├── api/README.md                    # documented as the v2 orders surface, empty now
└── sitemap.xml/+server.ts           # both locales, hreflang
src/params/locale.ts                 # matcher: only 'nl'
```

- Menu/home load via `load` functions calling the typed query layer — **never inline queries in components**.
- `is_available === false` renders the sold-out state in v1 (extension point proven).
- With `DATABASE_URL` unset, the same `load` path serves the typed fallback dataset + logs a warning.

## 3. Module boundaries

```
src/lib/
├── types/            # Category, Product, MenuCategory (later Order) — plain TS, no deps
├── server/db/        # client.ts (neon init + env check), categories.ts, products.ts, fallback.ts
├── components/
│   ├── menu/         # MenuSection, DishCard, SoldOutBadge, Price (cents → €) — typed props, reusable in v2 admin previews
│   └── site/         # Header, Footer, LangToggle, Seo, JsonLd
├── i18n/             # en.ts, nl.ts (typed dictionaries), index.ts helper
└── config/site.ts    # name, address, hours, phone/WhatsApp/email placeholders (TODO-flagged), map link
```

`ARCHITECTURE.md` documents each boundary + "How to add the admin console" + "How to add ordering". `PRODUCT.md` + `DESIGN.md` (Impeccable context files) written in Phase A.

## 4. Design direction (Impeccable, brand register)

- **Mood:** "Accra street kitchen at dusk — charcoal smoke, red clay, roasted corn, hand-painted signboard lettering."
- **Color (Committed strategy, OKLCH):** clay-crimson primary ≈ `oklch(0.50 0.17 22)` carrying 30–60% of the surface (hero band, footer, CTAs, category headers); pure-white bg `oklch(1 0 0)`; ink ≈ `oklch(0.22 0.02 30)` (≥7:1); maize-gold accent ≈ `oklch(0.80 0.14 85)` for badges/highlights; white text on all saturated fills. Deep green appears only as a semantic "fresh/available" nuance if needed — not a flag palette. Exact values contrast-verified during build.
- **Type:** Young Serif for display (chunky, hand-painted menu-board warmth) + Hanken Grotesk for body. Self-hosted via Fontsource, subset, `font-display: swap`. Fluid `clamp()` scale, ≥1.25 ratio.
- **Imagery:** real, URL-verified stock photography of Ghanaian dishes (full-bleed hero; dish thumbnails on cards); alt text written in brand voice, bilingual. `image_url` per product keeps photos swappable.
- **Motion:** one orchestrated hero entrance + small staggered menu reveals; `prefers-reduced-motion` alternatives throughout; no scroll-jacking.
- **Accessibility:** WCAG AA verified contrast, semantic landmarks, skip link, visible focus states, keyboard-clean nav.
- **Performance:** no client JS beyond SvelteKit hydration needs, responsive `<img srcset>` with explicit dimensions, lazy loading below the fold, Lighthouse ≥ 95 target.

## 5. SEO & local discoverability

- `Seo` component: per-page title/description, canonical, OG/Twitter tags, static OG image, `hreflang` EN↔NL pairs.
- `Restaurant` JSON-LD: name, Hogevecht 1 address, geo, `servesCuisine: Ghanaian`, `openingHoursSpecification` from `site.ts` (placeholder hours flagged TODO).
- `sitemap.xml` server route (both locales); `static/robots.txt` pointing at it.

## 6. Phased build order (commit per phase, `svelte-check` + lint after each)

| Phase                | Delivers                                                                                                                                                                                                                                                                                                                          |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A — Foundation**   | Swap adapter-auto → `@sveltejs/adapter-vercel`; add `@neondatabase/serverless` + Fontsource fonts; delete demo routes/cruft; Tailwind v4 `@theme` tokens (palette, type, spacing); `site.ts` config; i18n dictionaries + locale matcher; site layout shell (header/footer/lang toggle); `PRODUCT.md`, `DESIGN.md`; initial commit |
| **B — Data layer**   | `db/migrations/0001_init.sql`, `db/seed.sql`, `db/README.md` (Neon setup steps); `src/lib/types/`; `src/lib/server/db/` with env check + typed fallback; `.env.example` (names only, blank)                                                                                                                                       |
| **C — Pages**        | Home (hero, featured, hours, map link), Menu (categories, sold-out badge from data), About, Contact; verified imagery                                                                                                                                                                                                             |
| **D — SEO & polish** | Seo component wired on every page, JSON-LD, sitemap, robots, OG image; motion pass; a11y + contrast verification; `(admin)` guard scaffold; `api/README.md`; `ARCHITECTURE.md`                                                                                                                                                    |
| **E — Verify**       | `svelte-check`, lint, production build; Playwright smoke (both locales, sold-out badge visible); Impeccable audit; security review; point-by-point re-check against this plan                                                                                                                                                     |

## Open questions / deliberately left out

- **Real opening hours, phone/WhatsApp, email** — placeholders flagged TODO in `src/lib/config/site.ts` (single edit point).
- **Real photography** — stock stands in until you have photos; swap via `image_url` + hero asset.
- **Neon project creation** — your step; `db/README.md` will contain the exact click-path + `psql`/copy-paste commands for migration + seed.
- **v2 auth library** (Auth.js vs Lucia) — decided when the admin console is built; guard scaffold is auth-agnostic.
- **Analytics / cookie banner** — out of scope; v1 collects no personal data, so no banner needed.
- **Ordering & admin console** — v2 by design; extension steps documented in `ARCHITECTURE.md`.
