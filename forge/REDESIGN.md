# Redesign, December 2026

What changed between 25 and 30 December 2026, why, how it was checked, and what is still open. The
design system itself is described in [DESIGN.md](../DESIGN.md).

![The four pages before and after the redesign](redesign-before-after.webp)

## In short

- **A new look on every page.** Each page is painted one colour, like a row of kiosks in Accra, and
  every dish is a round plate seen from above.
- **The right food.** Each of the ten dishes has a photo that shows it. The old stock photos showed
  other food.
- **More reasons to come by.** The site says whether the kitchen is open now, explains how to eat
  kenkey, and keeps menu, directions and WhatsApp within reach of a thumb.
- **Sturdier.** The site stays up when the database is down, sends security headers, and loads
  nothing from other companies.
- **As fast or faster**, with three times as many photos, and 63 automated tests instead of 7.

The scope is still version 1: a site that shows, no ordering.

## What was wrong

| Found                                                                                                         | Now                                                                          |
| ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Photos showed other food: a Nepali platter as kenkey, chicken with white rice as jollof, grilled meat as fish | A correct photo for every dish, with credits on the about page               |
| All photos came straight from Unsplash, which gave it every visitor's IP address                              | Everything is served by the site itself, and a test keeps it that way        |
| A database that failed or hung gave visitors an error page                                                    | After five seconds the page loads without the menu and offers the phone      |
| Switching language left the page marked as English, so screen readers read Dutch with an English voice        | The language follows, and a test checks it                                   |
| No security headers                                                                                           | A Content-Security-Policy and three others                                   |
| English prices changed from €12.50 to € 12,50 after loading in Safari                                         | The same on server and browser                                               |
| No page of its own for a wrong address, and the Svelte logo as the site's icon                                | "This plate is empty", in both languages, and an icon of its own             |
| "Get directions" opened a search result                                                                       | Opens directions                                                             |
| Google was pointed to `lomnava.example`, an address that doesn't exist                                        | To the live site, `lomnava.vercel.app`                                       |
| No region was set, so Vercel would make every page in Washington, D.C.                                        | Frankfurt, next to the visitors and the database                             |
| Tests ran against whatever was open on port 5173, even another project                                        | Tests start their own servers and use the production build that visitors get |
| 24 known vulnerabilities in dependencies, 2 of them critical                                                  | 4, none critical (see "Still open")                                          |

## What is new for visitors

- **Open or closed, right now:** "Open until 20:00" or "Closed, opens tomorrow at 11:00". Always in
  Amsterdam time, with room for holidays.
- **First time? Use your hands:** how to eat kenkey in four steps.
- **From corn to kenkey:** how it is made, on the about page.
- **How to say it:** six dish names, so nobody has to be shy at the counter.
- **On phones:** a bar with menu, directions and WhatsApp. On the menu page, calling takes the place
  of the menu link.
- **On the menu:** a bar with the categories that shows where you are, and an empty stamped plate for
  what is sold out.
- **For Google:** the whole menu as structured data, with prices and what is sold out. Before, it was
  only told where the menu page is.
- **For link previews:** a picture with the name on it, instead of a stock photo.

## Measured

Lighthouse on an emulated phone with a slow 4G connection, production build, both versions on the
same computer. The scores for accessibility, best practices and SEO were 100 and still are.

| Page    | Performance | Largest paint | Page weight  | Requests to other companies |
| ------- | ----------- | ------------- | ------------ | --------------------------- |
| Home    | 99 → 99     | 2.1 → 2.1 s   | 449 → 382 KB | 4 → 0                       |
| Menu    | 100 → 100   | 0.6 → 0.6 s   | 122 → 315 KB | 0 → 0                       |
| About   | 98 → 100    | 2.5 → 1.9 s   | 300 → 222 KB | 1 → 0                       |
| Contact | 100 → 100   | 0.7 → 0.6 s   | 120 → 127 KB | 0 → 0                       |

The menu page is heavier because it had no photos before and has nine now. They load as you scroll.

## How it was checked

- All 63 tests pass in Chromium. The browser tests also passed in WebKit (Safari's engine) and
  Firefox, apart from the two that need a broken database.
- Every page was looked at in both languages, from 320 to 1920 pixels wide.
- Also tried: no JavaScript, slow fonts, reduced motion, Windows' high-contrast mode, clicking
  through pages faster than they change, and a database that can't be reached.
- The live site, all eight pages in Chromium and WebKit: no errors, no broken images, and nothing
  from other companies.

**Not checked:** real phones, a screen reader, and the SQL, because there is no database yet.

## Still open

For the owner. The site is already live, so visitors see the placeholders until these are done:

- [ ] Postal code, phone, WhatsApp, email and opening hours in `src/lib/config/site.ts`
- [ ] Holidays under `closedDates` in the same file, or the site says "Open" on a day it isn't. So far
      only 1 January 2027 is in
- [ ] A domain of its own, if there will be one. Until then `url` in the same file is
      `https://lomnava.vercel.app`
- [ ] The kitchen's own photos ([how](../DESIGN.md#plates-and-photos))
- [ ] The pronunciations in "How to say it". Waakye was looked up; the rest needs a native speaker's
      ear, the Dutch spellings most of all
- [ ] The new texts, in both languages. The description of how kenkey is made is general; the kitchen
      may do it differently
- [ ] If a database already exists: run `db/migrations/0002_dish_photos.sql`

For the developer:

- **SvelteKit 3**, with version 7 of the Vercel adapter, solves three of the four remaining warnings.
  They concern features this site doesn't use. Upgrade before building the admin console, which will
  need forms.
- **`tar`**, the last one, comes with a build tool of the Vercel adapter and never runs on the site.

## New files

No new Svelte components: the existing ones got options, such as `layout="row"` on `DishCard` and
`view="status"` on `HoursList`.

| File                                                                 | What for                                          |
| -------------------------------------------------------------------- | ------------------------------------------------- |
| `src/lib/hours.ts`                                                   | Is the kitchen open, and until or from when       |
| `src/lib/sign.ts`                                                    | Letter widths, so titles fill their column        |
| `src/lib/config/paint.ts`                                            | Which page and category gets which colour         |
| `src/lib/config/photos.ts`                                           | Photo credits                                     |
| `src/routes/+error.svelte`                                           | The 404 and 500 page                              |
| `src/routes/robots.txt/+server.ts`                                   | Replaces `static/robots.txt`, follows the domain  |
| `src/lib/hours.test.ts`, `src/lib/server/db/fallback.test.ts`        | Opening hours; the built-in menu matches the seed |
| `db/migrations/0002_dish_photos.sql`                                 | The new photos, for a database that exists        |
| `static/dishes/`, `src/lib/assets/photos/`                           | Photos of the dishes; photos on the pages         |
| `static/og.jpg`, `static/favicon.png`, `static/apple-touch-icon.png` | Link preview and icons                            |
