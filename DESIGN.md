# Design

Visual system for Lomnava Kenkey House. Tokens live in `src/routes/layout.css` (Tailwind v4 `@theme`); this file explains the intent behind them.

## Theme

Mood: **"Accra street kitchen at dusk — charcoal smoke, red clay, roasted corn, hand-painted signboard lettering."**
Color strategy: **Committed** — one saturated brand color (clay) carries 30–60% of the surface (hero, footer, CTAs, category headers) on a pure-white base. Warmth is carried by the brand color, typography, and imagery — never by a tinted cream background.

## Colors (OKLCH)

| Token               | Value                   | Role                                                                       |
| ------------------- | ----------------------- | -------------------------------------------------------------------------- |
| `--color-bg`        | `oklch(1 0 0)`          | Page background. Pure white, no hidden warmth.                             |
| `--color-surface`   | `oklch(96.5% 0.008 30)` | Cards, panels, section tints.                                              |
| `--color-ink`       | `oklch(22% 0.02 30)`    | Body text. ≥ 7:1 on bg.                                                    |
| `--color-muted`     | `oklch(44% 0.015 30)`   | Secondary text. ≥ 4.5:1 on bg.                                             |
| `--color-clay`      | `oklch(50% 0.17 22)`    | Primary brand. White text on it, always.                                   |
| `--color-clay-deep` | `oklch(38% 0.14 25)`    | Footer, hover states, depth.                                               |
| `--color-maize`     | `oklch(83% 0.13 85)`    | Accent: badges, highlights, links on clay. **Ink** text on it (pale fill). |
| `--color-leaf`      | `oklch(45% 0.09 150)`   | Semantic only (fresh/available nuance). Sparing. Not a flag palette.       |

Rules: white text on all saturated clay fills (Helmholtz-Kohlrausch); on clay-deep, secondary text is `white/75`+ (transparency of the text color, never gray); selection highlight is maize.

## Typography

- Display: **Young Serif** (400 only) — chunky, warm, hand-painted menu-board physicality. h1–h3.
- Body: **Hanken Grotesk Variable** — clean, humanist, hardworking.
- Both self-hosted via Fontsource, imported in the root layout.
- Fluid `clamp()` scale for headings, ratio ≥ 1.25 between steps; display max ≤ 6rem; letter-spacing never tighter than −0.04em.
- `text-wrap: balance` on headings, `pretty` on prose; body line length ≤ 72ch.

## Layout

- Mobile-first; content column `max-w-5xl` with `px-4 sm:px-6`.
- Full-bleed clay hero with food photography is the canonical opening move.
- Menu grids: `repeat(auto-fit, minmax(280px, 1fr))` — breakpoint-free.
- Vary section rhythm (generous separations, tight groupings); no identical card grids.
- Semantic z-index scale: `--z-sticky` (10) → `--z-overlay` (20) → `--z-toast` (30).

## Components

- `site/Header` — wordmark, nav (aria-current), `LangToggle`.
- `site/Footer` — clay-deep block: address + directions, hours, contact channels.
- `site/LangToggle` — pill link to the same page in the other locale.
- `menu/*` (Phase C) — `MenuSection`, `DishCard`, `SoldOutBadge`, `Price` (cents → €). Typed props, reusable in the v2 admin.

## Motion

- One orchestrated hero entrance per page-load; small staggered reveals for menu items. Ease-out (quart/expo), no bounce.
- Never gate content visibility on a transition; reveals enhance an already-visible default.
- Every animation has a `prefers-reduced-motion: reduce` alternative (crossfade or none).

## Imagery

- Real food photography (verified stock until the owner's photos arrive), full-bleed hero + dish cards via `products.image_url`.
- Search the physical object ("kenkey wrapped in corn husk on enamel plate"), not the category ("African food").
- Alt text is part of the voice, bilingual, specific.
- Never colored-div placeholders where a photo belongs.

## Bans (project-specific, on top of Impeccable's absolute bans)

Cream/beige page background · Ghana-flag palette · tracked-uppercase eyebrow labels · side-stripe borders · gradient text · identical card grids · monospace-as-decoration.
