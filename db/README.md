# Database — Neon Postgres

The site reads its menu from a [Neon](https://neon.tech) Postgres database through the
server-only query layer in `src/lib/server/db/`. **Until `DATABASE_URL` is set, the site
serves the built-in fallback menu (identical to `seed.sql`) and logs a warning — nothing
breaks.**

## One-time setup

1. Create a project at [console.neon.tech](https://console.neon.tech) (region: AWS eu-central-1 is closest to Amsterdam).
2. Copy the connection string (the pooled one is fine) from the project dashboard.
3. Locally: copy `.env.example` to `.env` and paste the string as `DATABASE_URL`.
   On Vercel: add `DATABASE_URL` under Project → Settings → Environment Variables.
4. Apply the migrations and the seed, either by pasting the files into the Neon **SQL Editor**
   (in order), or with psql:

   ```sh
   psql "$DATABASE_URL" -f db/migrations/0001_init.sql
   psql "$DATABASE_URL" -f db/migrations/0002_dish_photos.sql
   psql "$DATABASE_URL" -f db/seed.sql
   ```

**Already have a database from before December 2026?** Run only `0002_dish_photos.sql`. It
replaces the three stock photos that showed other dishes, fills in the missing ones, and
leaves any photo you set yourself alone.

## When the database can't be reached

A page waits at most five seconds, then carries on without the menu: the home page leaves
the dishes out, and the menu page asks people to call. The server log says `[db] query
failed`. The built-in menu is not used in that case, because it could offer dishes that are
sold out.

## Conventions

- Migrations are plain SQL, numbered (`0001_…`, `0002_…`), applied in order, never edited
  after they've run against the shared database.
- `seed.sql` and `src/lib/server/db/fallback.ts` hold the same menu. A test compares them, so
  change both.
- `seed.sql` is idempotent (truncates + re-inserts) — dev/demo data only. Never run it
  against a database whose menu the owner has been editing.
- The v2 tables (`orders`, `order_items`, the `order_status` enum) are sketched in
  `ARCHITECTURE.md` and will arrive as `0004_orders.sql` when ordering is built, after the
  `0003` migration for the admin login.
