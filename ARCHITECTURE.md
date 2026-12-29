# Architecture — Lomnava Kenkey House

v1 is a bilingual (EN/NL) marketing site whose menu is data-driven from day one. The
structure exists so two v2 features slot in without a rewrite: an **order management
system** and an **admin console**. This document records the boundaries and the exact
extension steps.

## Stack

SvelteKit (Svelte 5 runes) · TypeScript strict · TailwindCSS v4 (CSS-first tokens in
`src/routes/layout.css`) · **Neon Postgres** via `@neondatabase/serverless` · deployed on
Vercel (`@sveltejs/adapter-vercel`), in Frankfurt: next to the visitors and the database.

> The original brief specified Supabase; the owner chose Neon during planning
> (`forge/DECISIONS.md`). Consequence: there is no public database API layer — all
> access is server-side, and authorization is enforced in the app, not via RLS.

## Module boundaries

| Path                       | Owns                                                                                                                                 | Rules                                                                                                                                                                                                                                                                                                                                              |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/lib/types/`           | Domain read model: `Category`, `Product`, `MenuCategory` (v2 adds `Order`, `OrderItem`, `OrderStatus`)                               | Plain TS, zero dependencies. Both the site and the future admin import from here.                                                                                                                                                                                                                                                                  |
| `src/lib/server/db/`       | All database access. `client.ts` (lazy Neon client, `orNull`), one module per entity (`categories.ts`, `products.ts`), `fallback.ts` | Only importable server-side. **No inline SQL anywhere else** — pages talk to these modules through `load` functions. When `DATABASE_URL` is unset, modules serve `fallback.ts` (a typed mirror of `db/seed.sql`, compared by a test) and log one warning. When the database fails, `orNull` turns the query into `null` and the page does without. |
| `src/lib/components/menu/` | Presentational menu pieces: `MenuSection`, `DishCard`, `SoldOutBadge`, `Price`                                                       | Typed props only, no data fetching — reusable inside v2 admin previews as-is.                                                                                                                                                                                                                                                                      |
| `src/lib/components/site/` | Shell + meta: `Header`, `Footer`, `LangToggle`, `HoursList`, `Seo`, `RestaurantJsonLd`                                               | Read `src/lib/config/site.ts` for real-world facts.                                                                                                                                                                                                                                                                                                |
| `src/lib/config/site.ts`   | Every real-world fact (address, hours, closing days, phone, domain) and the contact links made from them                             | Single edit point; placeholders are TODO-flagged.                                                                                                                                                                                                                                                                                                  |
| `src/lib/config/paint.ts`  | Which page and which menu category gets which colour                                                                                 | The colours themselves are in `src/routes/layout.css` (see `DESIGN.md`).                                                                                                                                                                                                                                                                           |
| `src/lib/config/photos.ts` | Credits for the Wikimedia Commons photos, shown on the about page                                                                    | The licences require them. Remove a line when its photo is replaced.                                                                                                                                                                                                                                                                               |
| `src/lib/hours.ts`         | `openStatus`: is the kitchen open now, and until or from when?                                                                       | Always counts in Amsterdam time. Knows closing days, breaks and closing after midnight.                                                                                                                                                                                                                                                            |
| `src/lib/sign.ts`          | Letter widths of the title font, so titles can fill their column                                                                     | Used with the `sign-fit` utility. New widths are only needed when the title font changes.                                                                                                                                                                                                                                                          |
| `src/lib/i18n/`            | Typed EN/NL dictionaries + locale helpers                                                                                            | `Dict` is inferred from `en.ts`; `nl.ts` must satisfy it, so missing keys fail `svelte-check`.                                                                                                                                                                                                                                                     |
| `db/`                      | `migrations/*.sql` (numbered, append-only), `seed.sql`, `README.md`                                                                  | Applied manually via Neon SQL editor or psql (see `db/README.md`).                                                                                                                                                                                                                                                                                 |

## Routes

```
src/routes/
├── (site)/[[lang=locale]]/      # public site; root = EN, /nl/... = NL (matcher: src/params/locale.ts)
│   ├── +layout.ts               # resolves locale for every page below
│   ├── +page.svelte(.server.ts) # home — featured dishes from DB
│   ├── menu/                    # full menu from DB, live sold-out badges
│   ├── about/  ├── contact/
├── (admin)/admin/+layout.server.ts  # v2 guard scaffold — 404s until auth exists
├── api/README.md                # reserved v2 ordering surface (documented, empty)
├── sitemap.xml/+server.ts       # both locales + hreflang
├── robots.txt/+server.ts        # served from code, so it follows the domain in site.ts
├── +error.svelte                # 404 and 500, in the language of the address
src/hooks.server.ts              # <html lang>, security headers and font preloading per request
```

## When something is down

- **Database unreachable or slow:** `load` functions wrap their queries in `orNull`, which gives up
  after five seconds. The visitor loses the menu, not the address and phone number.
- **No JavaScript, or not loaded yet:** every page is complete HTML. Only the phone menu, the
  highlighted category and the ticking "Open until" line need scripts.
- **Older browser:** scroll animations and page transitions are left out. Nothing depends on them.

## Data model (v1, live)

`categories` (id, slug, name_en, name_nl, sort_order) ←— `products` (id, category_id,
slug, name, description_en, description_nl, price_cents **integer EUR**, image_url,
is_available, is_featured, sort_order, created_at, updated_at + trigger).

`is_available = false` renders the sold-out state today — this is the proven admin-console
extension point. `is_featured` drives the home page.

## Data model (v2, sketched — do not create yet)

```sql
create type order_status as enum ('received','preparing','ready','completed','cancelled');

create table orders (
  id             uuid primary key default gen_random_uuid(),
  status         order_status not null default 'received',
  customer_name  text not null,
  customer_phone text not null,
  note           text,
  total_cents    integer not null check (total_cents > 0),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create table order_items (
  id               uuid primary key default gen_random_uuid(),
  order_id         uuid not null references orders(id) on delete cascade,
  product_id       uuid not null references products(id) on delete restrict,
  quantity         integer not null check (quantity > 0),
  unit_price_cents integer not null  -- price snapshot at order time
);
```

## Security posture

- `DATABASE_URL` is server-only (`$env/dynamic/private`), never logged, never `PUBLIC_`.
- v1 application code performs **reads only**; there is no write path to abuse.
- v1 collects no personal data (contact is outbound tel/WhatsApp/mailto links), so there
  is no cookie banner and no GDPR data inventory to maintain yet. Ordering (v2) changes
  this: customer name/phone enter the database and need a retention policy.
- A Content-Security-Policy (`vite.config.ts`) only lets scripts, styles and fonts load from the site
  itself. Images may come from any `https:` address, because `image_url` can. A new outside service
  (a map, analytics, a payment form) has to be added there first. Vercel's preview toolbar is
  blocked by it as well, which doesn't matter to visitors.
- The other security headers are set in `src/hooks.server.ts`.
- Text from the database is escaped everywhere, also inside the structured data
  (`RestaurantJsonLd`), so a dish name can't smuggle in a script.
- v2 writes are gated by session auth (Auth.js or Lucia — pick when building) enforced in
  `(admin)`'s layout guard and in every `api/` handler. App-level enforcement replaces the
  RLS posture from the original Supabase brief.

## How to add the admin console (v2)

1. Upgrade to SvelteKit 3 first. The open security advisories for version 2 are about forms,
   prerendered pages and remote functions. v1 uses none of those, but an admin console needs forms.
2. Pick the auth library (Auth.js or Lucia). Add a `users`/session migration
   (`db/migrations/0003_…`), storing only the owner's login — no public signup.
3. Replace the 404 in `src/routes/(admin)/admin/+layout.server.ts` with the session
   check (unauthenticated → redirect to `/admin/login`).
4. Add write functions to `src/lib/server/db/products.ts` (`createProduct`,
   `updateProduct`, `setAvailability`) — same module, same row-mapping helpers.
5. Build admin pages under `(admin)/admin/` with SvelteKit form actions calling those
   functions. Reuse `DishCard`/`Price` from `src/lib/components/menu/` for live previews.
6. Toggling `is_available` already flows to the public menu on the next request — no
   extra cache invalidation exists to forget.

## How to add ordering (v2)

1. Apply the sketched migration above as `db/migrations/0004_orders.sql` (after the auth
   migration) and add `Order`/`OrderItem`/`OrderStatus` to `src/lib/types/`.
2. Create `src/lib/server/db/orders.ts`: `createOrder` (validate every product id is
   available, snapshot `unit_price_cents` server-side — never trust client prices),
   `listOpenOrders`, `updateStatus`.
3. Implement the endpoints documented in `src/routes/api/README.md`; rate-limit the
   public POST.
4. Customer flow: a cart island on the menu page (menu components already take typed
   `Product` props) posting to `api/orders`.
5. Staff flow: an orders board under `(admin)/admin/orders` polling `listOpenOrders`.
