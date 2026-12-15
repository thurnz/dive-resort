# DESIGN.md: Talim Point Dive Resort

The visual specification for this site. `AGENTS.md` covers how to build; this file covers how it looks.
Source mockup: `docs/design/` (exported from the Claude design canvas "Dive resort landing page mockup", Home artboard). When this file and the mockup disagree, this file wins; flag the difference.

If something you need is not defined here, use the nearest existing token and leave a `TODO(design):` comment. Do not invent new values.

---

## 1. Direction

**Mood:** deep ocean, cinematic. The page should feel like the start of a trip: adventurous, but calm and trustworthy enough to book.

**Principles**
- **Photography leads.** Big, full-bleed underwater and coastal images do the selling; the UI stays dark and quiet around them.
- **One warm color in a cold world.** Coral is reserved for the primary action, so "Check availability" is always the brightest thing on screen.
- **Glass over water.** Overlays (nav, card captions, booking form) are translucent dark panels with a background blur, as if seen through water.
- **Flat backgrounds.** No background gradients anywhere. The only gradient is on the hero heading text.
- **Generous space.** Large section padding and few elements per section.

---

## 2. Color

Dark theme only.

### Core palette

| Token | Hex | Use |
|---|---|---|
| `abyss` | `#04121A` | Page background |
| `trench` | `#071E2A` | Alternating section bands (About) |
| `surface` | `#0A1F2B` | Cards, FAQ items, testimonials, form inputs |
| `reef` | `#0A2A3A` | Hero and CTA fallback behind photos |
| `seabed` | `#020B10` | Footer |
| `foam` | `#F2F7F8` | Primary text |
| `mist` | `#C9DCE2` | Secondary text on photos and glass (hero subline, card copy, form labels) |
| `tide` | `#9DB4BD` | Muted text on solid dark surfaces (body copy, captions, footer) |
| `lagoon` | `#5EE6E0` | Accent: eyebrow labels, logo mark, link hover, focus ring, price tags |
| `coral` | `#FF8A50` | Primary action only (buttons, nav CTA) |
| `on-coral` | `#04121A` | Text and icons on coral |
| `sun` | `#FFC46B` | Ratings stars, "Most booked" tag, guarantee line |

### Overlays, glass and lines

| Token | Value | Use |
|---|---|---|
| `scrim-hero` | `rgba(4, 18, 26, 0.55)` | Over the hero photo |
| `scrim-cta` | `rgba(4, 18, 26, 0.60)` | Over the CTA photo |
| `glass-nav` | `rgba(4, 18, 26, 0.45)` + `blur(16px)` | Floating nav |
| `glass-card` | `rgba(4, 18, 26, 0.70)` + `blur(12px)` | Caption panel on service cards |
| `glass-form` | `rgba(4, 18, 26, 0.75)` + `blur(16px)` | Booking form |
| `line-subtle` | `rgba(255, 255, 255, 0.08)` | Card and FAQ borders |
| `line` | `rgba(255, 255, 255, 0.10)` | Dividers (footer rule) |
| `line-glass` | `rgba(255, 255, 255, 0.14)` | Borders on glass panels |
| `line-strong` | `rgba(255, 255, 255, 0.18)` | Inputs, pills |
| `line-button` | `rgba(255, 255, 255, 0.30)` | Secondary button outline |
| `foam-dim` | `rgba(242, 247, 248, 0.30)` | Unrevealed words in the tagline section |

### Image placeholders

Until real photos arrive, picture slots use flat tints with a small `tide`-like label (`#6F9AA8`, Caption 5):
`#0F3446`, `#12384A`, `#163C4C`. Vary the tint between neighbors so the grid doesn't look like one block.

### Rules
- Coral appears **only** on the primary action. Never use it for text links, icons or decoration.
- Lagoon is an accent, not a fill: small labels, icons, hover and focus. Never a large background.
- Body text on solid surfaces uses `tide`; on photos and glass, use `mist` for better contrast.
- Every text and background pair must meet WCAG AA (4.5:1, or 3:1 at 24px and up). All pairs above pass.

---

## 3. Typography

**Typeface:** Manrope, one family for everything. Weights **400, 500, 600** only. No italics, no weights above 600 in the UI.
Load with `next/font/google` (`subsets: ['latin']`, `display: 'swap'`).

### Text styles

Every piece of text uses one named style. Sizes follow Tailwind's default scale.

| Style | Size / line height | Weight | Tracking | Use |
|---|---|---|---|---|
| `heading-1` | 60 / 60 | 600 | -0.02em | Hero headline, tagline section, CTA headline |
| `heading-2` | 48 / 48 | 600 | -0.02em | Section headings |
| `heading-4` | 30 / 36 | 600 | 0 | Service card titles |
| `heading-6` | 20 / 28 | 600 | 0 | List item titles, form title, footer brand |
| `stat` | 60 / 60 | 600 | 0 | Big numbers in social proof |
| `title-2` | 18 / 28 | 600 | 0 | FAQ questions |
| `quote` | 18 / 28 | 500 | 0 | Testimonial text |
| `body-lg` | 18 / 28 | 400 | 0 | Hero subline, CTA subline |
| `body` | 16 / 24 | 400 | 0 | Running text, FAQ answers |
| `body-strong` | 16 / 24 | 600 | 0 | Logo, inline links ("Meet the team →") |
| `body-sm` | 14 / 20 | 400 | 0 | Card descriptions, footer text |
| `label` | 14 / 20 | 500 | 0 | Nav links, form labels, rating line |
| `label-strong` | 14 / 20 | 600 | 0 | Names, card links, footer headings |
| `eyebrow` | 12 / 16 | 600 | 0.16em, UPPERCASE | Section kickers (`lagoon` color) |
| `caption` | 12 / 16 | 500 or 600 | 0 | Prices on cards, badges, testimonial roles |
| `button-md` | 16 / 24 | 600 | 0 | Main buttons |
| `button-sm` | 14 / 20 | 600 | 0 | Nav CTA |

### Hero headline treatment
- Text gradient left to right, `#FFFFFF` → `#9B9B9B` (`bg-clip-text text-transparent`). The only gradient on the site.
- Hero headline and subline: `max-width: 680px`.
- Break lines where the thought breaks ("Leave Manila on Friday. / Be on the reef wall by noon.").

### Rules
- `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs. No single orphaned word on a last line.
- Sentence case for headings and buttons.
- On phones, `heading-1` steps down to 36/40 and `heading-2` to 30/36.

---

## 4. Spacing and layout

### Spacing scale (only these values)

`0 · 2 · 4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64 · 80 · 96` px

### Layout

| Item | Desktop | Phone |
|---|---|---|
| Content max width | 1280px, centered | full width |
| Section padding (vertical) | 96px | 64px |
| Page side padding | 64px | 24px |
| Section heading to content | 48px | 32px |
| Card gap | 24px | 16px |
| Gap inside a text stack | 24px (heading groups), 8 to 12px (card text) | same |

### Grids
- Services, testimonials: 3 columns on desktop, 1 column on phones (cards min width 320px, then wrap).
- Stats: 4 columns desktop, 2 columns tablet, 2 columns phone.
- About: image and text side by side (1:1) on desktop, stacked on phones (image first).
- FAQ: 2 columns on desktop, 1 on phones.
- CTA: copy and form side by side on desktop, stacked on phones.
- Breakpoints: Tailwind defaults (`md` 768px, `lg` 1024px).

---

## 5. Radius

| Token | Value | Use |
|---|---|---|
| `rounded-lg` | 8px | Form inputs and selects |
| `rounded-xl` | 12px | Buttons |
| `rounded-2xl` | 16px | FAQ items, glass caption panels, gallery tiles, hero info strips |
| `rounded-3xl` | 24px | Cards, images, booking form |
| `rounded-full` | 9999px | Nav bar, nav CTA, pills, avatars |

**Nested radius:** when one shape sits inside another with a gap under 32px, inner radius = outer radius − gap. Example: the service card (24px) holds its glass caption 8px in, so the caption is 16px.

---

## 6. Elevation and borders

- No drop shadows. Depth comes from photography, scrims and glass blur.
- Borders go all the way around an element or not at all (never one side only), except full width section dividers and list row separators.
- Cards on solid backgrounds: `surface` fill with a 1px `line-subtle` border.

---

## 7. Components

### Navigation
- Floating pill, centered, 24px from the top, sized to its content.
- `glass-nav` background, 1px `line-glass` border, `rounded-full`, padding 8px 8px 8px 24px, 32px gap between groups.
- Contents: logo (lagoon wave icon + "Talim Point", `body-strong`), links (`label`, 24px apart), then the coral CTA pill (`button-sm`, padding 8px 16px).
- Current page gets `aria-current="page"` and full `foam`; other links `foam` at hover → `lagoon`.
- Phones: logo + CTA + menu button. The menu opens as a full height panel (`abyss` at 95% with a strong blur); links fade up 24px, staggered 60ms, whole sequence under 400ms. The menu icon morphs between open and close.

### Buttons

| Variant | Style |
|---|---|
| Primary | `coral` fill, `on-coral` text, `button-md`, padding 12px 24px, `rounded-xl`, optional trailing arrow icon |
| Secondary | Transparent, 1px `line-button` border, `foam` text, same size as primary |
| Nav CTA | Primary colors, `button-sm`, padding 8px 16px, `rounded-full` |
| Text link | `body-strong` or `label-strong`, `foam`, hover `lagoon`, trailing "→" |

States: hover lightens the fill slightly or shifts the border to `lagoon`; active `scale(0.98)`; focus a 2px `lagoon` outline with a 2px offset; disabled 40% opacity, no pointer. Minimum height 44px.

### Service card (Diving, Courses, Stay)
- Whole card is a link to its sub page. Min height 520px, `rounded-3xl`, photo full bleed.
- Bottom caption panel: `glass-card`, 8px inset, padding 24px, `rounded-2xl`.
- Caption contents in order: price tag (`caption`, `lagoon`; the featured card uses `sun` and "Most booked"), title (`heading-4`), one line description (`body-sm`, `mist`), link text (`label-strong`).
- Hover: image scales to 1.04 inside the card; caption stays still.

### Stat
- `stat` number in `foam`, label below in `body-sm` `tide`, 8px gap.

### Testimonial card
- `surface` fill, `line-subtle` border, `rounded-3xl`, padding 32px, 24px gap.
- Quote in `quote` style with straight quotes; footer pinned to the bottom with a 40px round avatar, name (`label-strong`) and role · city (`caption`, `tide`).

### FAQ item
- `<details>` with `surface` fill, `line-subtle` border, `rounded-2xl`, padding 24px.
- Question `title-2`; answer `body`, `tide`, 12px below.
- Open and close with a rotating plus icon on the right (base curve, 300ms).

### Booking form
- Panel: `glass-form`, 1px `line-glass` border, `rounded-3xl`, padding 32px, 16px gap between rows.
- Title "Check availability" in `heading-6`.
- Fields: label above in `label` `mist`, 8px gap; input `surface` fill, 1px `line-strong` border, `rounded-lg`, padding 12px, `foam` text, `color-scheme: dark` for date pickers.
- Two fields per row on desktop (Arrival, Departure; Divers, Certification), then Email full width, then a full width primary button.
- Errors: inline under the field in `body-sm`, with the border switched to coral. Confirmation replaces the form with a calm message ("Thanks, Mika. We'll reply with availability within a few hours.").

### Eyebrow
- `eyebrow` style in `lagoon`, 12px above the section heading.

### Pills and badges
- `caption`, padding 4px 12px, `rounded-full`, 1px `line-strong` border, `mist` text. Featured badge: `sun` fill with `on-coral` text.

### Footer
- `seabed` background, padding 64px top, 32px bottom.
- Columns: brand + one line description, Explore (Diving, Courses, Stay, Gallery), Resort (About, Contact, Check availability), Visit (address, phone, email).
- Column headings `label-strong` `foam`; links and text `body-sm` `tide`, hover `lagoon`.
- Bottom row above a `line` divider: copyright left; Privacy policy, Terms and social links right, in `caption`.

---

## 8. Page structure: Home

In this order:

1. **Hero:** full screen (min 900px desktop, 100svh on phones) photo or video with `scrim-hero`, floating nav, then bottom left: eyebrow, `heading-1` gradient headline, `body-lg` subline, primary button + star rating line.
2. **Tagline:** one `heading-1` statement, max width 960px. First sentence in `foam`, the rest in `foam-dim`, revealed word by word on scroll (see Motion).
3. **Services:** eyebrow + `heading-2` + short intro on the right, then three service cards.
4. **Social proof:** four stats, then three testimonial cards.
5. **About:** `trench` band; photo left, story right, ending with a "Meet the team →" link.
6. **FAQ:** `heading-2` and six questions in two columns.
7. **CTA:** full bleed photo with `scrim-cta`; headline, subline, guarantee line with shield icon, Messenger secondary button, booking form on the right.
8. **Footer.**

Sub pages (Diving, Courses, Stay, Gallery, About, Contact) reuse the nav, section and card styles above.

---

## 9. Iconography

- **Phosphor Icons**, Regular weight (2px stroke look, rounded caps and joins). No Material icons and no emoji.
- Sizes: 16px inline with captions, 18 to 20px in buttons and labels, 24px standalone.
- Icons inherit `currentColor`. Decorative icons get `aria-hidden="true"`.
- Used so far: waves (logo), arrow right, star (filled, `sun`), shield check, chat circle (Messenger), plus (FAQ).

---

## 10. Imagery

- **Subjects:** divers over reef walls, sun rays from the surface, turtles and schools of fish, macro life (nudibranchs, frogfish), the boat at dawn, rooms with a sea view, real staff and guests.
- **Look:** deep natural blues, true color, no heavy filters or HDR. Wide shots for heroes, close crops for cards.
- **Hero:** a short muted looping video is ideal; always provide a still poster.
- Images sit under scrims when text is on top. Text never sits directly on an unscrimmed photo.
- Aspect ratios: service cards portrait (about 3:4), About 5:4, gallery tiles mixed.

---

## 11. Motion

| Token | Value |
|---|---|
| `ease-out-expo` | `cubic-bezier(0.22, 1, 0.36, 1)` (the only easing curve) |
| `duration-layout` | 500ms (position, size, transforms) |
| `duration-hover` | 300ms (color and opacity changes; never under 200ms) |
| `duration-reveal` | 700ms |

- Animate only `transform` and `opacity`.
- **Section reveal:** each section rises 32px and fades in once when it enters the viewport (IntersectionObserver). It does not replay on scroll up.
- **Tagline reveal:** each word moves from `foam-dim` to `foam` in reading order as it crosses a trigger line about 60% down the viewport.
- **Service cards:** image scale 1 → 1.04 on hover over 500ms.
- **Reduced motion:** no movement; reveals become a simple fade and the tagline shows fully in `foam`.

---

## 12. Copy style

- Voice: warm, confident, specific. Talk about the experience (the wall at noon, the boat at 8:30) rather than features.
- Sentence case for headings and buttons.
- No hyphens inside copy; rephrase instead ("reef safe briefing", not "reef-safe").
- No exclamation marks in UI messages.
- Avoid filler: "world class", "unforgettable", "paradise", "revolutionize", "cutting edge", "effortless".
- Buttons say what happens: "Check availability", "Explore dive sites". Never "Learn more" or "Submit".
- Numbers are specific (₱1,850, 412 reviews, 8:30 am). In demos they are sample values; replace them with client facts before launch.

---

## 13. Tailwind theme (v4)

Paste into `app/globals.css`. Agents use these generated utilities instead of raw values.

```css
@import "tailwindcss";

@theme {
  /* Color */
  --color-abyss: #04121A;
  --color-trench: #071E2A;
  --color-surface: #0A1F2B;
  --color-reef: #0A2A3A;
  --color-seabed: #020B10;
  --color-foam: #F2F7F8;
  --color-foam-dim: rgb(242 247 248 / 0.3);
  --color-mist: #C9DCE2;
  --color-tide: #9DB4BD;
  --color-lagoon: #5EE6E0;
  --color-coral: #FF8A50;
  --color-on-coral: #04121A;
  --color-sun: #FFC46B;
  --color-placeholder-1: #0F3446;
  --color-placeholder-2: #12384A;
  --color-placeholder-3: #163C4C;
  --color-placeholder-label: #6F9AA8;

  --color-scrim-hero: rgb(4 18 26 / 0.55);
  --color-scrim-cta: rgb(4 18 26 / 0.6);
  --color-glass-nav: rgb(4 18 26 / 0.45);
  --color-glass-card: rgb(4 18 26 / 0.7);
  --color-glass-form: rgb(4 18 26 / 0.75);

  --color-line-subtle: rgb(255 255 255 / 0.08);
  --color-line: rgb(255 255 255 / 0.1);
  --color-line-glass: rgb(255 255 255 / 0.14);
  --color-line-strong: rgb(255 255 255 / 0.18);
  --color-line-button: rgb(255 255 255 / 0.3);

  /* Type (font variable set by next/font in layout.tsx) */
  --font-sans: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;

  /* Motion */
  --ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1);

  /* Layout */
  --container-site: 1280px;
}

@utility heading-1 { font-size: 3.75rem; line-height: 1; font-weight: 600; letter-spacing: -0.02em; text-wrap: balance; }
@utility heading-2 { font-size: 3rem; line-height: 1; font-weight: 600; letter-spacing: -0.02em; text-wrap: balance; }
@utility heading-4 { font-size: 1.875rem; line-height: 2.25rem; font-weight: 600; }
@utility heading-6 { font-size: 1.25rem; line-height: 1.75rem; font-weight: 600; }
@utility stat { font-size: 3.75rem; line-height: 1; font-weight: 600; }
@utility title-2 { font-size: 1.125rem; line-height: 1.75rem; font-weight: 600; }
@utility quote { font-size: 1.125rem; line-height: 1.75rem; font-weight: 500; }
@utility body-lg { font-size: 1.125rem; line-height: 1.75rem; font-weight: 400; text-wrap: pretty; }
@utility body { font-size: 1rem; line-height: 1.5rem; font-weight: 400; text-wrap: pretty; }
@utility body-strong { font-size: 1rem; line-height: 1.5rem; font-weight: 600; }
@utility body-sm { font-size: 0.875rem; line-height: 1.25rem; font-weight: 400; text-wrap: pretty; }
@utility label { font-size: 0.875rem; line-height: 1.25rem; font-weight: 500; }
@utility label-strong { font-size: 0.875rem; line-height: 1.25rem; font-weight: 600; }
@utility eyebrow { font-size: 0.75rem; line-height: 1rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; }
@utility caption { font-size: 0.75rem; line-height: 1rem; font-weight: 500; }
@utility button-md { font-size: 1rem; line-height: 1.5rem; font-weight: 600; }
@utility button-sm { font-size: 0.875rem; line-height: 1.25rem; font-weight: 600; }

@media (max-width: 767px) {
  .heading-1 { font-size: 2.25rem; line-height: 2.5rem; }
  .heading-2 { font-size: 1.875rem; line-height: 2.25rem; }
  .stat { font-size: 3rem; line-height: 1; }
}
```

Spacing and radius use Tailwind's defaults, limited to the values in sections 4 and 5.
