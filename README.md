# Lomnava Kenkey House

Bilingual (EN/NL) marketing site for Lomnava Kenkey House, a Ghanaian eatery at
Hogevecht 1, Amsterdam-Zuidoost. SvelteKit (Svelte 5 runes) · TypeScript strict ·
TailwindCSS v4 · Neon Postgres · Vercel.

The menu is data-driven from day one: `is_available` in the database renders live
sold-out badges, and the codebase is pre-structured for a v2 admin console and
ordering system — see [ARCHITECTURE.md](ARCHITECTURE.md).

## Develop

```sh
npm install
npm run dev
```

No database needed to start: without `DATABASE_URL` the site serves a typed fallback
menu identical to `db/seed.sql`. To connect the real database, follow
[db/README.md](db/README.md) and copy `.env.example` to `.env`.

`/` is English, `/nl/…` is Dutch. Real-world facts (hours, phone, address, domain) live
in one file: `src/lib/config/site.ts` — placeholders in it are TODO-flagged.

## Checks

```sh
npm run check     # svelte-kit sync + svelte-check
npm run lint      # prettier + eslint
npm run format
npm run test:e2e  # Playwright: unit and browser tests against the production build
npm run build     # production build (see Windows note)
```

> **Windows note:** `npm run build` packages for Vercel and needs symlink permission,
> which Windows grants only with Developer Mode enabled (Settings → System → For
> developers). Builds on Vercel itself are unaffected. The tests use the dev server on Windows
> for the same reason.

The tests start their own servers, on ports of their own, and never touch the real
database. They cover every page in both languages: what it shows, whether it fits screens
from 320 to 1920 pixels wide, accessibility (axe), and whether everything loads from the site
itself.

## Deploy (Vercel)

Import the repo in Vercel; the adapter is already configured. Set `DATABASE_URL` in
Project → Settings → Environment Variables.

Before launch:

- Replace the TODO facts in `src/lib/config/site.ts`: postal code, phone, WhatsApp, email and
  opening hours. The site tells visitors whether the kitchen is open and announces closing days a
  week ahead, so list holidays under `closedDates` in time.
- With a domain of its own, change `url` in the same file. Link previews, the sitemap and what
  Google reads follow it. Until then it is `https://lomnava.vercel.app`.
- Replace the photos with the kitchen's own ([DESIGN.md](DESIGN.md) explains how). Until then the
  credits on the about page have to stay.
- Let someone who speaks them check "How to say it" and the new Dutch and English texts
  (`src/lib/i18n/`).

## Docs

- [ARCHITECTURE.md](ARCHITECTURE.md) — boundaries, data model, v2 extension steps
- [DESIGN.md](DESIGN.md) / [PRODUCT.md](PRODUCT.md) — visual system and brand context
- [forge/PLAN.md](forge/PLAN.md) / [forge/DECISIONS.md](forge/DECISIONS.md) — build plan and decision log
- [forge/REDESIGN.md](forge/REDESIGN.md) — the December 2026 redesign: what changed, why, and what is left
