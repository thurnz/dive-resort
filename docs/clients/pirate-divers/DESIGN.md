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
| `glass-ink` | `#F3EDE2` | Text on dark glass (service card caption, booking form) |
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
| `glass-nav` | `rgb(18 17 17 / 0.6)` | Nav pill, with background blur |
| `glass-card` | `rgb(18 17 17 / 0.75)` | Service card caption panel |
| `glass-form` | `rgb(18 17 17 / 0.85)` | Booking form panel |
| `line-subtle` | `rgb(243 237 226 / 0.08)` | Card borders |
| `line` | `rgb(243 237 226 / 0.1)` | Dividers |
| `line-glass` | `rgb(243 237 226 / 0.14)` | Glass panel borders |
| `line-strong` | `rgb(243 237 226 / 0.2)` | Input borders |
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
| `heading-1` | 60/60 (36/40 on phones) | Display 600 | Hero, tagline, CTA heading, page titles |
| `heading-2` | 48/48 (30/36 on phones) | Display 600 | Section headings |
| `heading-4` | 30/36 | Display 600 | Service card titles, mobile menu links |
| `heading-6` | 20/28 | Barlow 600 | Feature titles, form title |
| `stat` | 60/60 (48 on phones) | Display 600 | Stat numbers |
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

Same scale and layout as the shared system: only 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96px. Container 1280px including 64px side padding (24px on phones). Sections 96px top and bottom (64px on phones).

### Grids
- Services: 3 columns desktop, 2 tablet, 1 phone; 24px gap (16px phone).
- Why (features): 4 columns desktop, 2 tablet, 1 phone.
- Stats: 4 columns desktop, 2 below.
- Gallery: 4 column mosaic on desktop, the lead tile spans 2 columns and 2 rows; 2 columns on phones with the lead tile full width and square.

---

## 5. Radius

| Element | Radius |
|---|---|
| Cards, feature cards, form panel, Our boats image | `rounded-3xl` (24px) |
| Service caption panel (8px inset), FAQ items, gallery tiles, feature icon chip | `rounded-2xl` (16px) |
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
Dark glass pill (`glass-nav`, `line-glass` border, blur) floating 24px from the top. The skull and cutlasses mark in bone (32px, `logo-mark.png`) and "Pirate Divers" in `body-strong`, six links in `label` `ink` (hover `accent`), then the red "Book your dive" pill. Phones: mark, CTA and menu button; the full height menu panel is `page` at 95% with blur and `heading-4` links.

### Buttons
| Variant | Style |
|---|---|
| Primary | `action` fill, `on-action` text, `button-md`, padding 12px 24px, `rounded-xl`, optional trailing arrow |
| Secondary (on photos) | Transparent, 1px `line-button` border, `media-ink` text, phone icon; hover border `media-accent` |
| Nav CTA | Primary colors, `button-sm`, padding 8px 16px, `rounded-full` |
| Text link | `body-strong`, `ink`, hover `accent`, trailing "→" |

States as in the shared spec: hover brightens the fill, active `scale(0.98)`, focus a 2px `accent` outline with 2px offset, disabled 40%, minimum height 44px.

### Service card
Full bleed image (placeholder until high resolution photos arrive), min height 520px, `rounded-3xl`. Dark glass caption: fact line (`caption`, `accent`), title (`heading-4`), description (`body-sm`, `glass-muted`), link text. The image scales to 1.04 on hover. The fact line holds the trip format, not a price: the client publishes no dive or course prices.

### Feature card (Why Pirate Divers)
`card` fill, `line-subtle` border, `rounded-3xl`, padding 32px, 16px gaps. A 48px `band` chip with a 24px Phosphor icon in `accent`, then the title (`heading-6`) and one or two lines of `body` `ink-muted`.

### Stat
`stat` number in `ink`, label in `body-sm` `ink-muted`. Only facts from the client: divers per boat, boats, Kittiwake trips a week, PADI specialties. No testimonials: the client's site has none to quote.

### FAQ item
`<details>` on `card` with border, `rounded-2xl`. Question `title-2`, answer `body` `ink-muted`, rotating plus icon.

### Booking form
Dark glass panel (`glass-form`), `rounded-3xl`, padding 32px. The shared inquiry form: Name and Email; "I'd like to" (full width); Preferred date (optional) and Group size; Message (optional). Labels in `label` `glass-muted`; inputs `control` fill with `line-strong` border. Errors inline under the field with the border in `action`. Success replaces the form: "Thanks, Sam. We'll reply to sam@example.com to confirm times and pickup."

### Footer
`footer` black, `footer-ink` headings, `footer-muted` links (hover `footer-accent`). Columns: brand line, Dive, Pirate Divers, Visit us (address, phone, email). Bottom row: copyright; privacy and social links.

---

## 8. Page structure: Home

| # | Section | Background | Notes |
|---|---|---|---|
| 1 | Hero | Placeholder (then photo) + `scrim-hero` | Eyebrow, two line heading, subline, primary CTA, "6 divers max" proof line |
| 2 | Services | `page` | "Three ways to get wet": dive trips, PADI training, Stingray City and island trips |
| 3 | Tagline | `page` | "Fewer divers on the boat, / more time with the cool stuff below it." Word by word reveal |
| 4 | Why (features) | `band` | Four reasons from their home and Cayman Diving pages |
| 5 | Stats | `page` | Visible heading "Small by design", four stats, no testimonials |
| 6 | Our boats (about) | `band` | Saffron and Serenity, from their Boats page |
| 7 | Gallery | `page` | Lead placeholder plus four client photos |
| 8 | FAQ | `page` | Seven questions answered from their site, charter prices included |
| 9 | Book your dive (CTA) | Placeholder (then photo) + `scrim-cta` | Booking form; phone as the quieter option |
| 10 | Footer | `footer` | |

No pricing section: the only prices on their site are private charters ($500 half day, $900 full day), which sit in the FAQ. Add a pricing section once the client sends dive and course prices.

---

## 9. Iconography

Phosphor, Regular weight (Bold for small check marks). 24px in feature chips, 20px in buttons, 16px in lists. Decorative icons are `aria-hidden`. The skull mark is the client's logo, not an icon; don't use it as a bullet or decoration.

---

## 10. Imagery

- Only the client's own photos, stored in `public/clients/pirate-divers/`. Never stock photos of identifiable people.
- The client's photos top out at 440 × 310px. Use them only where they render at or below that size: the four small gallery tiles. Never upscale them into the hero, service cards, Our boats or the CTA.
- Every larger slot is a placeholder that says which photo belongs there, marked `TODO(asset)`.
- Collages, tilted snapshots and cut outs from the old site are not reused.
- The logo mark is the skull and cutlasses from their logo, recolored bone, with the "Pirate Divers / Grand Cayman" lettering removed so it reads at 32px.
- TODO(asset): ask the client for photos at 1920px or wider: a wall or Kittiwake wide shot (hero), Saffron underway, Stingray City, a Discover Scuba student, both boats, and a vector logo.

---

## 11. Motion

Shared motion: sections rise 32px and fade in once (700ms, `cubic-bezier(0.22, 1, 0.36, 1)`), the tagline reveals word by word, service images scale on hover, the menu icon morphs. Reduced motion: fades only, tagline shown in full.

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
