# DESIGN.md: Pirate Divers Grand Cayman (redesign demo)

The visual specification for the Pirate Divers client demo at `/pirate-divers`. `AGENTS.md` covers how to build; this file covers how it looks.
Source: the client's current site, piratediversgrandcayman.com (content, logo and photos, read on 2026-12-15; the site itself dates from 2014). There is no canvas mockup; this file is the design.

Pirate Divers shares every component with the other client demos. What changes is the theme (this file, mapped in `app/themes/pirate-divers.css`), the content (`content/clients/pirate-divers.ts`) and which home sections are used, in what order.

If something you need is not defined here, use the nearest existing token and leave a `TODO(design):` comment. Do not invent new values.

---

## 1. Direction

**Mood:** modern pirate. A Jolly Roger flag flying over a small, well run Caribbean dive boat. The brand gets to be playful; the interface stays calm, dark and professional, so the photos of blue water and the red booking button do the shouting.

**Principles**
- **The flag sets the palette.** Near black and charcoal surfaces with bone white type, taken from their black and white skull and cutlasses logo.
- **One red.** Jolly red is reserved for the primary action, so "Book your dive" is always the loudest thing on screen. It comes from the red on the old site, brightened to read on dark.
- **Caribbean water as the accent.** Shallows turquoise marks eyebrows, links and icons: the color guests are flying to Grand Cayman for.
- **Small by design.** Their story is six divers to a boat, a guide on every dive, gear rinsed and set up for you. Lead with those facts, not with adjectives.
- **Pirate in the details, not the texture.** No wood grain, parchment, distressed edges or novelty fonts (the old site used all four). The skull mark, a condensed display face and a few word choices carry the theme.
- **Flat backgrounds.** No background gradients. The only gradient is on the hero heading text.

---

## 2. Color

Dark theme. Token names are the shared semantic names every theme fills in (`app/globals.css`); palette names are in brackets.

### Core palette

| Token | Hex | Palette | Use |
|---|---|---|---|
| `page` | `#121111` | flag | Page background |
| `band` | `#1A1817` | hull | Alternating section bands (Why, Our boats), feature icon chips |
| `card` | `#211E1C` | deck | Cards, FAQ items, stat surfaces |
| `media-fallback` | `#10262E` | deep water | Behind hero and CTA photos while they load |
| `footer` | `#0B0A0A` | powder | Footer |
| `ink` | `#F3EDE2` | bone | Primary text, headings, nav links |
| `ink-muted` | `#B3AA9D` | driftwood | Body copy, captions, card descriptions |
| `accent` | `#5ED0C9` | shallows | Eyebrows, links on hover, focus ring, icons, card price lines |
| `action` | `#C8352B` | jolly red | Primary action only (buttons, nav CTA), error borders |
| `on-action` | `#FFFFFF` | sailcloth | Text on jolly red |
| `highlight` | `#F2C14E` | doubloon | Guarantee line on the CTA photo; stars if a real rating is ever added |

### On photos, glass and controls

| Token | Value | Use |
|---|---|---|
| `media-ink` | `#F3EDE2` (bone) | Headings on photos (CTA), secondary button text |
| `media-muted` | `#DDD5C8` (sand) | Sublines and proof text on photos |
| `media-accent` | `#5ED0C9` (shallows) | Hero eyebrow, secondary button hover border |
| `glass-ink` | `#F3EDE2` | Text on dark glass (booking form) |
| `glass-muted` | `#D2CABD` | Descriptions and form labels on glass |
| `control` | `#211E1C` (deck) | Input and select fill |
| `control-ink` | `#F3EDE2` | Input text |
| `control-placeholder` | `#9A9184` | Placeholder text |
| `footer-ink` | `#F3EDE2` | Footer brand and column headings |
| `footer-muted` | `#A79E91` | Footer links and text |
| `footer-accent` | `#5ED0C9` | Footer link hover |
| `footer-line` | `rgb(243 237 226 / 0.1)` | Footer divider |

### Overlays, glass and lines

| Token | Value | Use |
|---|---|---|
| `scrim-hero` | `rgb(18 17 17 / 0.55)` | Flat layer over the hero photo |
| `scrim-cta` | `rgb(18 17 17 / 0.65)` | Flat layer over the CTA photo |
| `scrim-card` | `rgb(18 17 17 / 0.55)` | Layer over service column images (same as `scrim-hero`) |
| `glass-nav` | `rgb(18 17 17 / 0.6)` | Nav pill, with background blur |
| `glass-card` | `rgb(18 17 17 / 0.75)` | Boats collage badge ("Max 6"), set as `glass-badge` |
| `glass-form` | `rgb(18 17 17 / 0.85)` | Booking form panel |
| `line-subtle` | `rgb(243 237 226 / 0.08)` | Card borders |
| `line` | `rgb(243 237 226 / 0.1)` | Dividers, hairlines in the stats and FAQ lists, the nav rule |
| `line-glass` | `rgb(243 237 226 / 0.14)` | Glass panel borders |
| `line-strong` | `rgb(243 237 226 / 0.2)` | Input borders; the price rule inside service columns (`line-photo`) |
| `line-button` | `rgb(243 237 226 / 0.35)` | Secondary button border on photos |
| `heading-from` → `heading-to` | `#FFFFFF` → `#B3AA9D` | Hero heading text gradient, sailcloth to driftwood |

### Image placeholders
For every slot without a usable client photo (see §10): `placeholder-1` `#1C2A2D`, `placeholder-2` `#1F2E30`, `placeholder-3` `#233335`, label `#8FA9A8`. They read as dark water, not as broken images.

### Rules
- Jolly red is only for the primary action. Never for text, icons or decoration.
- Text contrast checked: `ink` on `page` 16.2:1, on `band` 15.2:1, on `card` 14.2:1; `ink-muted` 8.2:1 / 7.7:1 / 7.2:1; `accent` 10.2:1 / 9.6:1 / 9.0:1; `control-placeholder` on `control` 5.3:1; `footer-muted` on `footer` 7.5:1; `on-action` on `action` 5.3:1. The red button itself sits at 3.6:1 against `page`.
- `highlight` is used on photos and dark glass only.

---

## 3. Typography

**Fonts**, self hosted through `next/font`:
- **Barlow Condensed** SemiBold 600 for display: `heading-1`, `heading-2`, `heading-4` and `stat`. Tall, narrow and a little nautical, like lettering on a transom. It replaces the old site's novelty pirate font.
- **Barlow** Regular 400, Medium 500 and SemiBold 600 for everything else. Same family, so the two sit together without fuss.

No italics, nothing heavier than 600.

### Text styles
Shared with every theme (`app/globals.css`). Same names, sizes and line heights as the Talim Point spec. Two theme variables change for this client: `--font-display` (the display styles above) and `--display-tracking` (letter spacing on display styles, `0` here because a condensed face needs no tightening; the other themes keep `-0.02em`).

| Style | Size / line height | Font, weight | Use |
|---|---|---|---|
| `heading-1` | 60/60 (36/40 on phones) | Display 600 | Hero, tagline, CTA heading, page titles, footer wordmark |
| `heading-2` | 48/48 (30/36 on phones) | Display 600 | Section headings |
| `heading-4` | 30/36 | Display 600 | Service column titles, stat values, badge value, mobile menu links |
| `heading-6` | 20/28 | Barlow 600 | Feature titles, form title |
| `stat` | 60/60 (48 on phones) | Display 600 | Not used on Home: the stats list sets values in `heading-4` |
| `title-2` | 18/28 | Barlow 600 | FAQ questions |
| `body-lg` | 18/28 | Barlow 400 | Hero and CTA sublines |
| `body` | 16/24 | Barlow 400 | Body copy |
| `body-strong` | 16/24 | Barlow 600 | Logo name |
| `body-sm` | 14/20 | Barlow 400 | Descriptions, footer |
| `label` / `label-strong` | 14/20 | Barlow 500 / 600 | Nav links, form labels |
| `eyebrow` | 12/16, 0.16em, uppercase | Barlow 600 | Eyebrows |
| `caption` | 12/16 | Barlow 500 | Card fact lines |

### Hero headline treatment
Sailcloth to driftwood, left to right, on the text, over the scrimmed photo. Max width 680px for heading and subline, with the break where the thought breaks ("Small boats. / Big Cayman walls.").

### Rules
- Sentence case everywhere. Uppercase only through the `eyebrow` style.
- Headings balance, body copy is pretty wrapped; no single word on a last line.

---

## 4. Spacing and layout

Same scale and layout as the shared system: only 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96px. Home follows the shared editorial layout (`docs/design/mockup-home.png`): container 1344px including 48px side padding (24px on phones). Sub pages keep the 1280px container. Sections 96px top and bottom (64px on phones).

### Grids
- Services: 3 columns from 1280px wide with 24px gaps, stacked below that with 32px gaps.
- Why (features): 4 columns desktop, 2 tablet, 1 phone.
- Stats: heading on the left, the stats list on the right across two thirds of the width from 1024px; stacked below.
- Gallery: 4 column mosaic on desktop, the lead tile spans 2 columns and 2 rows; 2 columns on phones with the lead tile full width and square.

---

## 5. Radius

| Element | Radius |
|---|---|
| Service columns, feature cards, form panel, boats collage images | `rounded-3xl` (24px) |
| Gallery tiles, feature icon chip | `rounded-2xl` (16px) |
| Buttons | `rounded-xl` (12px) |
| Inputs | `rounded-lg` (8px) |
| Nav pill, nav CTA, avatars | `rounded-full` |

---

## 6. Elevation and borders

- Flat, like Talim Point: no shadows (`--elevation-card` unset). Cards separate from the page by their `card` or `band` fill and a 1px `line-subtle` border.
- Glass panels: 1px `line-glass` border and a background blur.
- Never a border on one side of a card.

---

## 7. Components

All components are shared; this section lists what Pirate Divers uses and how the theme dresses them.

### Navigation
The shared editorial nav: a full width transparent bar over the hero, padding 24px 48px, bottom rule in `line`. The skull and cutlasses mark in bone (32px, `logo-mark.png`) and "Pirate Divers" in `body-strong` on the left; six links in `label` `ink` (hover `accent`) and the red "Book your dive" pill on the right. Below 640px the pill hides (the hero's button is on the first screen); below 1024px the links move into the full height menu panel, `page` at 95% with blur and `heading-4` links.

### Buttons
| Variant | Style |
|---|---|
| Primary | `action` fill, `on-action` text, `button-md`, padding 12px 24px, `rounded-xl`, optional trailing arrow |
| Secondary (on photos) | Transparent, 1px `line-button` border, `media-ink` text, phone icon; hover border `media-accent` |
| Nav CTA | Primary colors, `button-sm`, padding 8px 16px, `rounded-full` |
| Text link | `body-strong`, `ink`, hover `accent`, trailing "→" |

States as in the shared spec: hover brightens the fill, active `scale(0.98)`, focus a 2px `accent` outline with 2px offset, disabled 40%, minimum height 44px.

### Service column
The shared service column. "Three ways to get wet": a hairline above, heading left and intro right, then three columns.
- Each column is one link to its sub page: min height 680px, `rounded-3xl`, full bleed image (placeholder until high resolution photos arrive) under `scrim-card`, padding 40px, content at the bottom.
- Content: title (`heading-4`, `media-ink`), description (`body`, `media-muted`), then a `line-photo` rule with the trip format on the left and the link text with "→" on the right, both `label-strong` `media-ink`. The trip format stands where other clients show a price: the client publishes no dive or course prices.
- Hover or keyboard focus: the image scales to 1.04; the `scrim-card` layer lifts off the top of the image while the bottom 45%, behind the text, stays as dark as at rest; the link text turns `media-accent` and its "→" nudges 4px right. Press: the column scales to 0.98. Timings as in the shared spec §11.

### Feature card (Why Pirate Divers)
`card` fill, `line-subtle` border, `rounded-3xl`, padding 32px, 16px gaps. A 48px `band` chip with a 24px Phosphor icon in `accent`, then the title (`heading-6`) and one or two lines of `body` `ink-muted`.

### Stats ("Small by design")
The shared proof section without reviews: the heading (`heading-2`) on the left, a list of four hairline rows on the right, label in `label` `ink-muted` and value in `heading-4` `ink`. Only facts from the client: divers per boat, boats, Kittiwake trips a week, PADI specialties. No featured review or testimonials: the client's site has none to quote. Add them in the shared layout once the client sends real reviews.

### Our boats (collage)
Heading (`heading-2`), three paragraphs in `body` `ink-muted` and the "Meet Saffron and Serenity" link on the left. On the right, the shared collage: a wide placeholder for both boats top right, the client's Saffron photo bottom left with an 8px `band` border, and a round badge on the wide image's left edge: "Max" in `accent` over "6" in `heading-4` `ink`, on `glass-badge` with an `accent` ring. The badge holds their main promise, six divers at most, because the client publishes no founding year.

### FAQ
Heading (`heading-2`) on the left with a help line under it: "Still have a question? Contact us or call +1 345 324 3271." The phone number never wraps. Questions on the right as a hairline list of `<details>`, the first one open: question `title-2` `ink`, answer `body` `ink-muted`, a plus in `accent` that turns into a minus. Answers open and close as in the shared spec §11.

### Booking form
On the CTA photo: the heading, subline and footnote ("Pickup and drop off from your resort on every trip. · Or call +1 345 324 3271") on the left and the form panel on the right from 1024px; stacked and centered below that, with the footnote under the form. Dark glass panel (`glass-form`), `rounded-3xl`, padding 32px. The shared inquiry form: Name and Email; "I'd like to" (full width); Preferred date (optional) and Group size; Message (optional). Labels in `label` `glass-muted`; inputs `control` fill with `line-strong` border. Errors inline under the field with the border in `action`. Success replaces the form: "Thanks, Sam. We'll reply to sam@example.com to confirm times and pickup."

### Footer
The shared editorial footer: "Pirate Divers" as a large wordmark (`heading-1`) with the brand line under it. `footer` black, `footer-ink` headings, `footer-muted` links (hover `footer-accent`). Columns: brand line, Dive, Pirate Divers, Visit us (address, phone, email). Bottom row: copyright; privacy and social links.

---

## 8. Page structure: Home

| # | Section | Background | Notes |
|---|---|---|---|
| 1 | Hero | Placeholder (then photo) + `scrim-hero` | Two line heading, subline, primary CTA, "6 divers max" proof line. No eyebrow in the editorial hero |
| 2 | Tagline | `page` | "Fewer divers on the boat, / more time with the cool stuff below it." Word by word reveal |
| 3 | Services | `page` | "Three ways to get wet": dive trips, PADI training, Stingray City and island trips, as tall service columns |
| 4 | Why (features) | `band` | Four reasons from their home and Cayman Diving pages. Not in the mockup; kept from the client's content |
| 5 | Stats | `page` | "Small by design": heading left, four stats right, no reviews |
| 6 | Our boats (collage) | `band` | Saffron and Serenity, from their Boats page; "Max 6" badge |
| 7 | Gallery | `page` | Lead placeholder plus four client photos. Not in the mockup; kept from the client's content |
| 8 | FAQ | `page` | Seven questions answered from their site, charter prices included |
| 9 | Book your dive (CTA) | Placeholder (then photo) + `scrim-cta` | Headline left, booking form right; phone as the quieter option |
| 10 | Footer | `footer` | Editorial footer with the large wordmark |

No pricing section: the only prices on their site are private charters ($500 half day, $900 full day), which sit in the FAQ. Add a pricing section once the client sends dive and course prices.

---

## 9. Iconography

Phosphor, Regular weight (Bold for small check marks). 24px in feature chips, 20px in buttons, 16px in lists. Decorative icons are `aria-hidden`. The skull mark is the client's logo, not an icon; don't use it as a bullet or decoration.

---

## 10. Imagery

- Only the client's own photos, stored in `public/clients/pirate-divers/`. Never stock photos of identifiable people.
- The client's photos top out at 440 × 310px. Use them only where they render at or below that size: the four small gallery tiles and the small detail photo in the boats collage (Saffron, about 300px wide on desktop). Never upscale them into the hero, the service columns, the collage's wide image or the CTA.
- Every larger slot is a placeholder that says which photo belongs there, marked `TODO(asset)`.
- Collages, tilted snapshots and cut outs from the old site are not reused.
- The logo mark is the skull and cutlasses from their logo, recolored bone, with the "Pirate Divers / Grand Cayman" lettering removed so it reads at 32px.
- TODO(asset): ask the client for photos at 1920px or wider: a wall or Kittiwake wide shot (hero), Saffron underway, Stingray City, a Discover Scuba student, both boats, and a vector logo.

---

## 11. Motion

Shared motion: sections rise 32px and fade in once (700ms, `cubic-bezier(0.22, 1, 0.36, 1)`), the tagline reveals word by word, service columns zoom and brighten on hover or keyboard focus and scale to 0.98 when pressed, FAQ answers open and close, the menu links fade up 30ms apart (400ms total), the menu icon morphs. Reduced motion: fades only, tagline shown in full.

---

## 12. Copy style

- Sentence case for headings and buttons. No hyphens in copy we write ("first timers", "shore dives"). Proper names keep theirs.
- A little pirate goes a long way: one wink per section at most ("walked the plank" on the 404), never in buttons, errors or the form.
- Depths in feet, as the client writes them. Prices in dollars exactly as on their site ("$500"); TODO(content): confirm with the client whether these are US or CI dollars.
- Primary action: "Book your dive". Form submit: "Send booking request".
- Calm, specific system messages; no exclamation marks in our copy.
- Banned words as in the shared spec.

---

## 13. Theme mapping

Tokens are defined once in `app/globals.css` (`@theme`, with the Talim Point values as defaults) and overridden for this client in `app/themes/pirate-divers.css` under `:root:has([data-theme="pirate-divers"])`. The client layout sets `data-theme` from the client slug. Edit this file first, then mirror the change in the theme file.
