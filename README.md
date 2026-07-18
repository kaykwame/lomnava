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
npm run test:e2e  # Playwright smoke tests against the dev server
npm run build     # production build (see Windows note)
```

> **Windows note:** `npm run build` packages for Vercel and needs symlink permission,
> which Windows grants only with Developer Mode enabled (Settings → System → For
> developers). Builds on Vercel itself are unaffected.

## Deploy (Vercel)

Import the repo in Vercel; the adapter is already configured. Set `DATABASE_URL` in
Project → Settings → Environment Variables. Before launch: replace the TODO facts in
`src/lib/config/site.ts` and the domain in `static/robots.txt`.

## Docs

- [ARCHITECTURE.md](ARCHITECTURE.md) — boundaries, data model, v2 extension steps
- [DESIGN.md](DESIGN.md) / [PRODUCT.md](PRODUCT.md) — visual system and brand context
- [forge/PLAN.md](forge/PLAN.md) / [forge/DECISIONS.md](forge/DECISIONS.md) — build plan and decision log
