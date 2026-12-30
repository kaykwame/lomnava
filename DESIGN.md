# Design

Visual system for Lomnava Kenkey House. The tokens and utilities live in `src/routes/layout.css`
(Tailwind v4 `@theme`); this file explains the intent behind them.

## The idea: the page is the table

Every page is painted one flat colour, like a row of kiosks in Accra. Every dish is a round plate
seen from above. The lettering is as big as the board allows.

That idea decides most questions on its own:

- You know where you are by the colour: home is red, the menu yellow, about pink, contact blue.
- A sold-out dish is an empty plate with a stamp on it. A page that doesn't exist is an empty plate.
- The address is a street sign, blue enamel with white letters, because that is how a Dutch address
  looks, and because enamel plates look like that too.

## Paint

| Paint    | Hex       | Used for                          | Text on it       | Titles on it               |
| -------- | --------- | --------------------------------- | ---------------- | -------------------------- |
| `pepper` | `#d8321b` | Home, the making of kenkey        | white, 4.78 : 1  | white                      |
| `corn`   | `#ffc42e` | Menu, how to eat it, visiting     | ink, 10.93 : 1   | ink                        |
| `onion`  | `#ffb9c6` | About, finding us, error pages    | ink, 10.79 : 1   | `pepper-deep`, 4.11 : 1 \* |
| `enamel` | `#1d4fbf` | Contact, street signs             | white, 7.18 : 1  | white                      |
| `white`  | `#ffffff` | Breathing space between the paint | ink, 17.41 : 1   | pepper, 4.78 : 1           |
| `ink`    | `#2a1410` | Footer, category bar, phone menu  | white, 17.41 : 1 | corn, 10.93 : 1            |

\* Enough for large lettering (3 : 1), not for body text.

**How to use it.** Put `data-paint="corn"` on a block. Its background, text, headings, buttons and
focus rings follow. Don't set text colours by hand: pepper on corn or on onion looks fine and fails
at 3.0 : 1.

- A new page gets its paint in `src/lib/config/paint.ts`.
- Menu categories take turns, so one that is added in the database gets a paint by itself.
- `leaf` (`#38c96b`) is the dot next to "Open until 20:00" and nothing else.

## Lettering

- **Tac One** for titles, in capitals, in one weight. It is partly a revival of the wordmark of
  FESTAC '77, the pan-African arts festival in Lagos. Never use it for running text.
- **Hanken Grotesk** for everything else. Also for prices and the house number, because Tac One's 1
  looks like an I.
- Both are self-hosted through Fontsource.

**A sign fills its board.** Page titles and category names use the `sign-fit` utility: the largest
size at which the text still fits its `@container`. CSS can't measure text, so `src/lib/sign.ts` adds
up the letter widths:

```svelte
<div class="@container">
	<h1 class="sign-fit" style="--width: {lineWidth(title)}">{title}</h1>
</div>
```

`lineWidth` is for titles that stay on their own lines, `wordWidth` for ones that may wrap. This is
what keeps _Straatklassiekers_ on a phone screen, and any category the kitchen comes up with later.

Other titles use `text-sign-l`, `-m` or `-s`. An `h2` is large and an `h3` small by default.

## Plates and photos

The `plate` utility crops any square photo to a round plate. The round crop is what makes phone
photos from different kitchens look like one set, so don't show dishes in rectangles.

**To give a dish its own photo:**

1. Shoot from straight above, with the food in the middle. The corners are cut off.
2. Export it twice as a square WebP: 800 × 800 px as `static/dishes/<slug>.webp` and 400 × 400 px as
   `static/dishes/<slug>-400.webp`. Both are needed: the browser takes the one that
   fits.
3. Set the dish's `image_url` to `/dishes/<slug>.webp`.
4. If it replaces a photo from Wikimedia Commons, remove that line from `src/lib/config/photos.ts`.

A full `https://` address works as `image_url` too, but then every visitor downloads the same size,
from somebody else's server.

The other photos are in `src/lib/assets/photos/`, with the width in the file name. `static/og.jpg` is
the preview that WhatsApp and social media show. It contains the photo of the pot, so its credit
stays for as long as either is in use.

**The photos on the site now are not Lomnava's.** They show the right dishes, but were made by others
and shared on Wikimedia Commons. Most have a CC BY-SA licence, which requires the credits on the about
page and covers our cropped versions too.

Alt text says what is on the plate, in both languages. A dish's photo uses the dish's name.

## Layout

- Phone first. On phones the actions that matter (menu or call, directions, WhatsApp) sit in a bar
  within reach of a thumb.
- `shell` is the content column: up to 88rem wide, clear of the notch when a phone is held sideways.
- Sections change paint instead of using cards, borders or shadows. The only shadows are under things
  that lie on top: plates, signs and the phone's action bar.
- Layers: `--z-sticky` (10), `--z-overlay` (20), `--z-toast` (30).

## Components

| Component               | Notes                                                                                          |
| ----------------------- | ---------------------------------------------------------------------------------------------- |
| `site/Header`           | Logo, navigation, language. On phones a full-screen menu.                                      |
| `site/Footer`           | Address, hours, contact, the name across the full width, and the phone's action bar.           |
| `site/HoursList`        | `view="week"`: the hours, with closing days a week ahead. `view="status"`: "Open until 20:00". |
| `site/LangToggle`       | The same page in the other language.                                                           |
| `site/Seo`              | Title, description, canonical, language alternates, link preview.                              |
| `site/RestaurantJsonLd` | Structured data. Pass `menu` to describe every dish.                                           |
| `menu/MenuSection`      | One category in its paint, with the title staying in view on wide screens.                     |
| `menu/DishCard`         | `layout="card"` is a big plate that links to the menu, `layout="row"` is the dish's menu line. |
| `menu/Price`            | Cents to euros, written the way the language does.                                             |
| `menu/SoldOutBadge`     | The stamp on an empty plate.                                                                   |

Buttons are `btn`, or `btn btn-quiet` for the second choice next to one. Text links are `link`.

## Motion

- **Page load:** the pot comes up from under the counter. One moment per page load, not more.
- **Scrolling:** the pot turns as if stirred, and plates roll onto the table.
- **Changing page:** the painted page slides up like a kiosk's shutter. A dish that was clicked on the
  home page travels to its place on the menu.
- **Feedback:** 150 ms on everything that can be clicked.

Only position moves, never visibility: a page without animation is complete. That also covers
browsers without scroll-driven animations or view transitions. With reduced motion set, nothing moves.

## Don't

- Ghana-flag red, yellow and green as a colour scheme. Pink and blue are there to prevent it.
- Cream or beige backgrounds, dark fine-dining moods, or magazine styling with thin serifs.
- A photo with text over it as a hero, sliders, or grids of identical cards.
- Small spaced-out capitals above titles, gradient text, coloured stripes along the side of a block.
- Photos of food that isn't the dish they stand next to.
