# DESIGN.md: Talim Point Dive Resort

The visual specification for this site. `AGENTS.md` covers how to build; this file covers how it looks.
Source mockup: `docs/design/` (exported from the Claude design canvas "Dive resort landing page mockup", Home artboard). When this file and the mockup disagree, this file wins; flag the difference.

If something you need is not defined here, use the nearest existing token and leave a `TODO(design):` comment. Do not invent new values.

---

## 1. Direction

**Mood:** deep ocean, editorial, expensive. It should feel like a boutique hotel that happens to run dive boats, not a template.

**Principles**
- **Photography leads.** Large photos carry the emotion; the UI stays dark, quiet and out of the way.
- **Type does the luxury.** An elegant serif for headlines against a clean sans for everything else.
- **Lines, not boxes.** Group content with thin hairlines and space. Avoid cards, shadows and heavy containers.
- **Restraint.** No eyebrow labels above headings, no numbered labels, no decorative metadata (coordinates, "scroll" hints). If an element doesn't inform or lead to an action, leave it out.
- **One warm color.** Sand gold marks the primary action and a handful of functional details. Everything else is ocean and foam.
- **Flat backgrounds.** No background gradients. The only gradient is on the hero headline text.

---

## 2. Color

Dark theme only.

### Core palette

| Token | Hex | Use |
|---|---|---|
| `abyss` | `#04121A` | Page background |
| `trench` | `#071E2A` | Alternating section band (About) |
| `reef` | `#0A2A3A` | Fallback behind full-bleed photos (hero, CTA) |
| `seabed` | `#020B10` | Footer |
| `foam` | `#F2F7F8` | Primary text, headlines |
| `mist` | `#C9DCE2` | Secondary text on photos and glass; smaller testimonials |
| `tide` | `#9DB4BD` | Muted text on solid backgrounds: body copy, labels, footer |
| `sand` | `#E6C190` | Primary buttons and the few functional accents listed below |
| `on-sand` | `#04121A` | Text and icons on sand |

**Where sand is allowed:** primary buttons, the rating star, the quote mark on the featured review, FAQ +/− icons, the underline on caps text links, the "Est." badge ring, footer column headings, link hover and the focus ring. Nowhere else.

### Overlays, glass and lines

| Token | Value | Use |
|---|---|---|
| `scrim-hero` | `rgba(4, 18, 26, 0.50)` | Over the hero photo |
| `scrim-card` | `rgba(4, 18, 26, 0.40)` | Over service column photos |
| `scrim-cta` | `rgba(4, 18, 26, 0.55)` | Over the CTA photo |
| `glass-bar` | `rgba(4, 18, 26, 0.70)` + `blur(16px)` | Booking bar |
| `glass-badge` | `rgba(4, 18, 26, 0.60)` + `blur(8px)` | "Est." badge |
| `hairline` | `rgba(255, 255, 255, 0.12)` | Dividers: section header rule, stats list, testimonials, FAQ rows |
| `line-nav` | `rgba(255, 255, 255, 0.14)` | Nav bottom rule, booking bar border |
| `line-photo` | `rgba(255, 255, 255, 0.20)` | Price rule inside service columns |
| `line-footer` | `rgba(255, 255, 255, 0.10)` | Footer bottom rule |
| `foam-dim` | `rgba(242, 247, 248, 0.28)` | Unrevealed words in the tagline |

### Image placeholders

Until real photos arrive, picture slots use flat tints with a small label in `#6F9AA8` (12px):
`#0F3446`, `#12384A`, `#163C4C`. Vary the tint between neighbors.

### Rules
- Body text on solid backgrounds uses `tide`; on photos and glass, use `mist`.
- Every text and background pair must meet WCAG AA (4.5:1, or 3:1 at 24px and up). All pairs above pass.

---

## 3. Typography

Two families:

| Role | Family | Weights |
|---|---|---|
| Display (headlines, big numbers, quotes, wordmark) | **Cormorant Garamond** | 500, 600 (wordmark only) |
| UI and body | **Manrope** | 400, 500, 600 |

Load both with `next/font/google` (`subsets: ['latin']`, `display: 'swap'`). No italics anywhere.

### Text styles

Sizes follow Tailwind's default scale.

| Style | Family | Size / line height | Weight | Tracking | Use |
|---|---|---|---|---|---|
| `display-xl` | Serif | 96 / 96 | 500 | 0 | Footer wordmark |
| `display-1` | Serif | 72 / 72 | 500 | -0.01em | Hero headline, tagline, CTA headline |
| `display-2` | Serif | 60 / 60 | 500 | 0 | Section headings |
| `display-3` | Serif | 48 / 48 | 500 | 0 | Service titles, featured quote, stat values |
| `display-4` | Serif | 36 / 40 | 500 | 0 | Badge year |
| `wordmark` | Serif | 30 / 36 | 600 | 0.02em | Logo in the nav |
| `title` | Sans | 20 / 28 | 500 | 0 | FAQ questions |
| `body-lg` | Sans | 18 / 28 | 400 | 0 | Hero and CTA sublines, smaller testimonials |
| `body` | Sans | 16 / 24 | 400 | 0 | Running text, FAQ answers |
| `body-strong` | Sans | 16 / 24 | 600 | 0 | Names, inline links |
| `label` | Sans | 14 / 20 | 500 | 0 | Nav links, stat labels, rating line |
| `label-strong` | Sans | 14 / 20 | 600 | 0 | Prices, "Explore →" |
| `link-caps` | Sans | 14 / 20 | 600 | 0.08em, UPPERCASE | Standalone text links ("Meet the team") |
| `overline` | Sans | 12 / 16 | 600 | 0.24em, UPPERCASE | Footer column headings, badge "Est." |
| `field-label` | Sans | 12 / 16 | 600 | 0.16em, UPPERCASE | Booking bar field labels |
| `wordmark-sub` | Sans | 12 / 16 | 500 | 0.32em, UPPERCASE | "Dive resort" under the logo |
| `button-md` | Sans | 16 / 24 | 600 | 0 | Primary buttons |
| `button-sm` | Sans | 14 / 20 | 600 | 0 | Nav button |

### Hero headline treatment
- Text gradient left to right, `#FFFFFF` → `#9B9B9B` (`bg-clip-text text-transparent`). The only gradient on the site.
- Headline max width 920px; subline max width 560px.
- Break lines where the thought breaks ("Leave Manila on Friday. / Be on the reef wall by noon.").

### Phone sizes
`display-xl` 60/60 · `display-1` 48/48 · `display-2` 36/40 · `display-3` 30/36. Sans styles stay the same.

### Rules
- Uppercase is only for `link-caps`, `overline`, `field-label` and `wordmark-sub`. Never for headings or body text.
- `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs. No orphaned last word.
- Sentence case for headings and buttons.

---

## 4. Spacing and layout

### Spacing scale (only these values)

`0 · 2 · 4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64 · 80 · 96` px

### Layout

| Item | Desktop | Phone |
|---|---|---|
| Content max width | 1344px including 48px side padding (1248px of content) | full width |
| Page side padding | 48px | 24px |
| Section padding (vertical) | 96px | 64px |
| Section heading to content | 48px | 32px |
| Gap between columns | 24px (service columns), 64px (text vs media, stats vs quote) | stacked, 32px |

Nothing runs edge to edge except the hero, the About band background, the CTA photo and the footer background. Content always stays inside the content width.

### Grids
- Service columns: 3 across on desktop, stacked on phones (min width 360px before wrapping).
- Social proof: featured quote (about two thirds) beside the stats list (about one third); two smaller testimonials below in two columns.
- About: text left (max 520px), collage right; stacked on phones with the collage below.
- FAQ: heading block left (max 440px), question list right.
- Breakpoints: Tailwind defaults (`md` 768px, `lg` 1024px).

---

## 5. Radius

| Token | Value | Use |
|---|---|---|
| `rounded` | 4px | Buttons, photos, service columns |
| `rounded-lg` | 8px | Booking bar |
| `rounded-full` | 9999px | Avatars, the "Est." badge |

Everything else is square. Nested radius: when one shape sits inside another with a gap under 32px, inner radius = outer radius − gap (results of 2px or less stay square, e.g. the button inside the booking bar keeps 4px).

---

## 6. Elevation and borders

- No drop shadows and no cards. Depth comes from photography, scrims and glass blur.
- Hairlines (`hairline`) separate items in lists and rows. Use full-width top or bottom rules on list rows, never a single side border on a box.
- The only bordered boxes are the booking bar (`line-nav`), the badge (sand ring) and the small About photo (8px border in the band color, to separate it from the photo behind).

---

## 7. Components

### Navigation
- Full-width bar over the hero, transparent, padding 24px 48px, bottom rule `line-nav`.
- **Logo left:** `wordmark` "Talim Point" with `wordmark-sub` "Dive resort" underneath, left aligned.
- **Right group:** all links together (Diving, Courses, Stay, Gallery, About, Contact) in `label`, 32px apart, then the sand button (`button-sm`, padding 12px 24px, `rounded`). Never split the links around the logo.
- Current page: `aria-current="page"`. Hover: `foam` → `sand`.
- Phones: logo left, button + menu icon right. The menu opens as a full height `abyss` panel at 95% with a strong blur; links in `display-3`, each fading up 24px over 250ms with a 30ms stagger (400ms total for six links). The icon morphs between open and close.

### Buttons and links

| Variant | Style |
|---|---|
| Primary | `sand` fill, `on-sand` text, `button-md`, padding 16px 32px, `rounded`, trailing arrow icon |
| Nav button | Same colors, `button-sm`, padding 12px 24px |
| Caps link | `link-caps`, `foam`, 4px padding below a 1px `sand` underline |
| Inline link | `body-strong` in `foam`, underlined, hover `sand` |
| Column link | "Explore →" in `label-strong` |

States: hover lightens sand slightly; active `scale(0.98)`; focus a 2px `sand` outline with 2px offset; disabled 40% opacity. Minimum height 44px.

### Hero
- Full-bleed photo (or muted loop video), `scrim-hero`, min height 920px (100svh on phones).
- Content anchored bottom left, padding 96px top, 64px bottom: `display-1` headline, `body-lg` subline in `mist`, then the primary button and a rating line (one sand star + "4.9 from 412 diver reviews" in `label`, `mist`), 32px apart.
- No eyebrow, no extra metadata.

### Tagline
- `display-1`, max width 1080px. First sentence in `foam`, the rest in `foam-dim`, revealed word by word on scroll.

### Service column (Diving, Courses, Stay)
- Section header row: a full-width `hairline` above, then `display-2` "Three ways in" on the left and a short `body` intro in `tide` (max 420px) on the right.
- Each column is a link to its sub page: min height 680px, `rounded`, photo full bleed under `scrim-card`, padding 40px, content at the bottom.
- Content: `display-3` title, `body` description in `mist`, then a `line-photo` rule with the price (left) and "Explore →" (right) in `label-strong`. No labels or numbers above the title.
- Hover or keyboard focus: photo scales to 1.04 inside the column; the `scrim-card` overlay lifts off the top of the photo (clear above 80% of the height, fading out from 45%; the bottom 45%, behind the text, stays as dark as at rest); "Explore" turns `media-accent` and its "→" nudges 4px right.
- Press: the whole column scales to 0.98.

### Social proof
- **Featured review:** sand quote mark (40 × 32), `display-3` quote in `foam`, then a 48px round avatar, name (`body-strong`) and role · city (`label`, `tide`).
- **Stats list:** a `<dl>` of four rows separated by hairlines (top and bottom of the list too). Label left in `label` `tide`, value right in `display-3`.
- **Smaller reviews:** two columns, each with a `hairline` above and 32px padding; quote in `body-lg` `mist`; caption name in 600 + " · role, city" in `tide`.

### About collage
- `trench` band. Text on the left: `display-2` heading, two `body` paragraphs in `tide`, a caps link.
- Collage on the right, min height 640px:
  - Main photo: 80% of the width, 520px tall, anchored top right.
  - Detail photo: 44% of the width, 320px tall, anchored bottom left, overlapping the main photo, with an 8px `trench` border.
  - Badge: 128px circle, 1px `sand` ring, `glass-badge`, "Est." in `overline` sand over the year in `display-4`. Placed top left, overlapping the main photo's edge.
- Phones: collage keeps its overlap but scales to the screen width (min height about 420px).

### FAQ
- Left: `display-2` heading and one help line in `tide` with an inline link to Contact.
- Right: a list of `<details>` rows, each with a `hairline` above (and one below the last). Row padding 24px top and bottom.
- Question in `title`; a sand "+" on the right that turns into "−" when open (300ms rotate). Answer in `body` `tide`, max 640px, 12px below.
- First question open by default.

### CTA and booking bar
- Full-bleed photo with `scrim-cta`; content centered: `display-1` headline, `body-lg` subline in `mist`, then the booking bar, then a footnote line.
- Booking bar: max width 1040px, `glass-bar`, 1px `line-nav` border, `rounded-lg`, padding 8px, 2px gap. Fields (Arrival, Departure, Divers, Certification) each with a `field-label` in `tide` above a borderless input in 16/24 `foam` (500), padding 12px 16px. Sand primary button at the end. On phones the fields stack and the button goes full width.
- Footnote: "Free cancellation up to 14 days before arrival · Or message us on Messenger" in `label`, `mist`, with the Messenger part as a link.
- Errors appear under the bar in `label` with the field label turning sand; confirmation replaces the bar with one calm sentence.

### Footer
- `seabed`, padding 96px top, 32px bottom.
- Top row: `display-xl` "Talim Point" with a one line description in `label` `tide` underneath; link columns on the right (Explore, Resort, Visit) with `overline` sand headings and `label` links in `tide`, 12px apart.
- Bottom row above a `line-footer` rule: copyright left; Privacy policy, Terms, Facebook, Instagram right, in 12/16.

---

## 8. Page structure: Home

1. **Hero:** nav, headline, subline, primary button, rating line.
2. **Tagline:** one large two-tone statement.
3. **Services:** "Three ways in" header row and three photo columns.
4. **Social proof:** featured review with stats list, then two smaller reviews.
5. **About:** story text and overlapping photo collage on the `trench` band.
6. **FAQ:** heading block and six questions.
7. **CTA:** full-bleed photo, headline and booking bar.
8. **Footer.**

Sub pages (Diving, Courses, Stay, Gallery, About, Contact) reuse the nav, type styles, hairline lists and photo columns above.

---

## 9. Iconography

- **Phosphor Icons**, Regular weight. No Material icons and no emoji.
- Use icons sparingly: arrow right (primary button), filled star (rating), quote mark (featured review), plus/minus (FAQ). Avoid decorative icon rows.
- 16 to 18px inline, 24px standalone. Icons inherit `currentColor`; decorative ones get `aria-hidden="true"`.

---

## 10. Imagery

- **Subjects:** a lone diver above a reef wall with sun rays, turtles and schools of fish, macro life (pygmy seahorses, nudibranchs), the boat on glassy water at dawn, sea view rooms at dusk, the owners and real guests.
- **Look:** deep natural blues, true color, calm compositions with negative space. No heavy filters, HDR or busy stock shots.
- **Hero:** a short muted loop is ideal; always provide a still poster.
- Text on photos always sits on a scrim.
- Ratios: service columns tall portrait (about 2:3), About main photo landscape, detail photo portrait.

---

## 11. Motion

| Token | Value |
|---|---|
| `ease-out-expo` | `cubic-bezier(0.22, 1, 0.36, 1)` (the only easing curve) |
| `duration-layout` | 500ms (position, transforms) |
| `duration-hover` | 300ms for color and opacity on links and text. Buttons change on hover over their release timing, 160ms. Never under 160ms. |
| `duration-press` | 100ms press, 160ms release (`scale(0.98)` on buttons and service columns) |
| `duration-reveal` | 700ms |

- Animate `transform` and `opacity`. Content that opens and closes in place (FAQ answers) may also animate its height and the gap above it, clipped while it moves. Never animate width, margin, padding or position (`top`, `left`) anywhere else.
- **Section reveal:** sections rise 32px and fade in once on entering the viewport (IntersectionObserver); no replay.
- **Tagline reveal:** each word moves from `foam-dim` to `foam` in reading order as it crosses a line about 60% down the viewport.
- **Service columns:** on hover or keyboard focus, photo scale 1 → 1.04 and the overlay crossfade (see §7) over 500ms; the arrow nudges over 200ms. Press scale per `duration-press`.
- **Mobile menu:** links fade up 24px over 250ms, 30ms apart; the last of six settles at 400ms.
- **FAQ:** answers open and close over 250ms (height and opacity); the plus turns into a minus.
- **Form confirmation:** rises 8px and fades in over 400ms when it replaces the form.
- **Reduced motion:** no movement; reveals, the menu links, FAQ answers and the form confirmation become a simple fade; the tagline shows fully in `foam`; service photos don't zoom and the arrow doesn't nudge. Press feedback (`scale(0.98)`) stays.

---

## 12. Copy style

- Voice: warm, confident, specific. Describe the experience (the wall at noon, the boat at 8:30), not features.
- Sentence case for headings and buttons.
- No hyphens inside copy; rephrase instead ("reef safe briefing", not "reef-safe").
- No eyebrow or kicker labels above headings; the heading should stand on its own.
- No exclamation marks in UI messages.
- Avoid filler: "world class", "unforgettable", "paradise", "revolutionize", "cutting edge", "effortless".
- Buttons say what happens: "Check availability", "Explore". Never "Learn more" or "Submit".
- Numbers are specific (₱1,850, 412 reviews, 8:30). In demos they are sample values; replace them with client facts before launch.

---

## 13. Tailwind theme (v4)

Paste into `app/globals.css`. Agents use these generated utilities instead of raw values.

```css
@import "tailwindcss";

@theme {
  /* Color */
  --color-abyss: #04121A;
  --color-trench: #071E2A;
  --color-reef: #0A2A3A;
  --color-seabed: #020B10;
  --color-foam: #F2F7F8;
  --color-foam-dim: rgb(242 247 248 / 0.28);
  --color-mist: #C9DCE2;
  --color-tide: #9DB4BD;
  --color-sand: #E6C190;
  --color-on-sand: #04121A;
  --color-placeholder-1: #0F3446;
  --color-placeholder-2: #12384A;
  --color-placeholder-3: #163C4C;
  --color-placeholder-label: #6F9AA8;

  --color-scrim-hero: rgb(4 18 26 / 0.5);
  --color-scrim-card: rgb(4 18 26 / 0.4);
  --color-scrim-cta: rgb(4 18 26 / 0.55);
  --color-glass-bar: rgb(4 18 26 / 0.7);
  --color-glass-badge: rgb(4 18 26 / 0.6);

  --color-hairline: rgb(255 255 255 / 0.12);
  --color-line-nav: rgb(255 255 255 / 0.14);
  --color-line-photo: rgb(255 255 255 / 0.2);
  --color-line-footer: rgb(255 255 255 / 0.1);

  /* Type (variables set by next/font in layout.tsx) */
  --font-serif: var(--font-cormorant), ui-serif, Georgia, serif;
  --font-sans: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;

  /* Motion */
  --ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1);

  /* Layout */
  --container-site: 1344px;
}

/* Display (serif) */
@utility display-xl { font-family: var(--font-serif); font-size: 6rem; line-height: 1; font-weight: 500; text-wrap: balance; }
@utility display-1 { font-family: var(--font-serif); font-size: 4.5rem; line-height: 1; font-weight: 500; letter-spacing: -0.01em; text-wrap: balance; }
@utility display-2 { font-family: var(--font-serif); font-size: 3.75rem; line-height: 1; font-weight: 500; text-wrap: balance; }
@utility display-3 { font-family: var(--font-serif); font-size: 3rem; line-height: 1; font-weight: 500; text-wrap: balance; }
@utility display-4 { font-family: var(--font-serif); font-size: 2.25rem; line-height: 2.5rem; font-weight: 500; }
@utility wordmark { font-family: var(--font-serif); font-size: 1.875rem; line-height: 2.25rem; font-weight: 600; letter-spacing: 0.02em; }

/* UI and body (sans) */
@utility title { font-size: 1.25rem; line-height: 1.75rem; font-weight: 500; }
@utility body-lg { font-size: 1.125rem; line-height: 1.75rem; font-weight: 400; text-wrap: pretty; }
@utility body { font-size: 1rem; line-height: 1.5rem; font-weight: 400; text-wrap: pretty; }
@utility body-strong { font-size: 1rem; line-height: 1.5rem; font-weight: 600; }
@utility label { font-size: 0.875rem; line-height: 1.25rem; font-weight: 500; }
@utility label-strong { font-size: 0.875rem; line-height: 1.25rem; font-weight: 600; }
@utility link-caps { font-size: 0.875rem; line-height: 1.25rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; }
@utility overline { font-size: 0.75rem; line-height: 1rem; font-weight: 600; letter-spacing: 0.24em; text-transform: uppercase; }
@utility field-label { font-size: 0.75rem; line-height: 1rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; }
@utility wordmark-sub { font-size: 0.75rem; line-height: 1rem; font-weight: 500; letter-spacing: 0.32em; text-transform: uppercase; }
@utility button-md { font-size: 1rem; line-height: 1.5rem; font-weight: 600; }
@utility button-sm { font-size: 0.875rem; line-height: 1.25rem; font-weight: 600; }

@media (max-width: 767px) {
  .display-xl { font-size: 3.75rem; line-height: 1; }
  .display-1 { font-size: 3rem; line-height: 1; }
  .display-2 { font-size: 2.25rem; line-height: 2.5rem; }
  .display-3 { font-size: 1.875rem; line-height: 2.25rem; }
}
```

Spacing and radius use Tailwind's defaults, limited to the values in sections 4 and 5.