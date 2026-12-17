# DESIGN.md: Passion Dive (redesign demo)

The visual specification for the Passion Dive client demo at `/passion-dive`. `AGENTS.md` covers how to build; this file covers how it looks.
Source: the client's current site, passiondivecenter.com (content, photos and logo, read on 2026-12-15). There is no canvas mockup; this file is the design.

Passion Dive shares every component with the other client demos. What changes is the theme (this file, mapped in `app/themes/passion-dive.css`), the content (`content/clients/passion-dive.ts`) and which home sections are used, in what order.

If something you need is not defined here, use the nearest existing token and leave a `TODO(design):` comment. Do not invent new values.

---

## 1. Direction

**Mood:** bright tropical, sunlit shallows. The page should feel like standing on the deck at Kontiki at 10 in the morning: clear turquoise water, white boats, a yellow deck, and a team that's easy to talk to.

**Principles**
- **The water sells it.** Their own photos are bright, saturated and real. Show them big, crop them well, and keep the UI light and clean around them.
- **Light surfaces, navy ink.** White and warm sand backgrounds, text in the deep navy of their trident logo.
- **One warm color.** Mango is reserved for the primary action, so "Plan your dive" is always the warmest thing on screen.
- **Clear prices up front.** "All inclusive pricing" is a reason people choose them, so the price list is a full section on Home, not a link.
- **Their voice, tidied.** Keep their facts and their warmth; trim the copy so each line says one thing.
- **Flat backgrounds.** No background gradients. The only gradient is on the hero heading text.

---

## 2. Color

Light theme. Token names are the shared semantic names every theme fills in (`app/globals.css`); palette names are in brackets.

### Core palette

| Token | Hex | Palette | Use |
|---|---|---|---|
| `page` | `#FFFFFF` | shell | Page background |
| `band` | `#F5EFE3` | sand | Alternating section bands (Why, About), price "Included" panels, feature icon chips |
| `card` | `#FFFFFF` | shell | Cards, FAQ items, testimonials, price groups |
| `media-fallback` | `#0E6F7D` | lagoon deep | Behind hero and CTA photos while they load |
| `footer` | `#0B2545` | trident | Footer |
| `ink` | `#0B2545` | trident | Primary text, headings, nav links |
| `ink-muted` | `#4A5A70` | slate | Body copy, captions, card descriptions |
| `accent` | `#08788A` | lagoon | Eyebrows, prices and notes, link hover, focus ring, icons |
| `action` | `#FFB020` | mango | Primary action only (buttons, nav CTA), error borders |
| `on-action` | `#0B2545` | trident | Text on mango |
| `highlight` | `#FFD166` | sunlight | Guarantee line on the CTA photo; stars if a real rating is ever added |

### On photos, glass and controls

| Token | Value | Use |
|---|---|---|
| `media-ink` | `#FFFFFF` | Headings on photos (CTA), secondary button text |
| `media-muted` | `#E6F4F7` (spray) | Sublines and proof text on photos |
| `media-accent` | `#B5F1F6` (shallows) | Hero eyebrow, secondary button hover border |
| `glass-ink` | `#0B2545` | Text on white glass (inquiry form) |
| `glass-muted` | `#3D4E64` (slate deep) | Descriptions and form labels on glass |
| `control` | `#FFFFFF` | Input and select fill |
| `control-ink` | `#0B2545` | Input text |
| `control-placeholder` | `#5F6E82` | Placeholder text |
| `footer-ink` | `#FFFFFF` | Footer brand and column headings |
| `footer-muted` | `#B8C7DA` | Footer links and text |
| `footer-accent` | `#B5F1F6` | Footer link hover |
| `footer-line` | `rgb(255 255 255 / 0.12)` | Footer divider |

### Overlays, glass and lines

| Token | Value | Use |
|---|---|---|
| `scrim-hero` | `rgb(11 37 69 / 0.6)` | Flat navy layer over the hero photo |
| `scrim-card` | `rgb(11 37 69 / 0.6)` | Navy layer over service column photos (same as `scrim-hero`) |
| `scrim-cta` | `rgb(11 37 69 / 0.65)` | Flat navy layer over the CTA photo |
| `glass-nav` | `rgb(255 255 255 / 0.85)` | Nav pill, with background blur |
| `glass-card` | `rgb(255 255 255 / 0.92)` | About badge ("Since 2011"), set as `glass-badge` |
| `glass-form` | `rgb(255 255 255 / 0.97)` | Inquiry form panel |
| `line-subtle` | `rgb(11 37 69 / 0.08)` | Card borders, price row dividers |
| `line` | `rgb(11 37 69 / 0.12)` | Dividers |
| `line-glass` | `rgb(11 37 69 / 0.1)` | Glass panel borders |
| `line-photo` | `rgb(255 255 255 / 0.12)` | Price rule inside service columns |
| `line-strong` | `rgb(11 37 69 / 0.22)` | Input borders |
| `line-button` | `rgb(255 255 255 / 0.6)` | Secondary button border on photos |
| `heading-from` → `heading-to` | `#FFFFFF` → `#C4ECF2` | Hero heading text gradient |

### Image placeholders
Only for slots without a client photo: `placeholder-1` `#D6ECEF`, `placeholder-2` `#CDE6EA`, `placeholder-3` `#C3DFE4`, label `#2F5F68`. Testimonial avatars use `placeholder-2`.

### Rules
- Mango is only for the primary action. Never for text, icons or decoration.
- Text contrast checked: `ink` on `page` 15.4:1, on `band` 13.4:1; `ink-muted` 7.0:1 and 6.1:1; `accent` 5.2:1 and 4.5:1; `on-action` on `action` 8.4:1; `footer-muted` on `footer` 9.0:1. White on the hero scrim stays above 4.8:1 over the brightest water in the photo.
- `accent` on `band` sits right at 4.5:1. Use it there only for text 14px and larger.
- `highlight` is for use on photos only; it fails contrast on white.

---

## 3. Typography

**Font:** Poppins only (Regular 400, Medium 500, SemiBold 600), self hosted through `next/font`. Its round, open shapes read as friendly and holiday-ready next to the navy. No italics, nothing heavier than 600.

### Text styles
Shared with every theme (`app/globals.css`). Same names, sizes and line heights as the Talim Point spec; only the typeface changes.

| Style | Size / line height | Weight | Use |
|---|---|---|---|
| `heading-1` | 60/60 (36/40 on phones) | 600 | Hero, tagline, CTA heading, page titles |
| `heading-2` | 48/48 (30/36 on phones) | 600 | Section headings |
| `heading-4` | 30/36 | 600 | Service column titles |
| `heading-6` | 20/28 | 600 | Feature titles, price group titles, prices, form title |
| `stat` | 60/60 (48 on phones) | 600 | Stat numbers |
| `title-2` | 18/28 | 600 | FAQ questions |
| `quote` | 18/28 | 500 | Review quotes |
| `body-lg` | 18/28 | 400 | Hero and CTA sublines |
| `body` | 16/24 | 400 | Body copy |
| `body-strong` | 16/24 | 600 | Price row labels, logo |
| `body-sm` | 14/20 | 400 | Descriptions, footnotes, footer |
| `label` / `label-strong` | 14/20 | 500 / 600 | Nav links, form labels, "Included" |
| `eyebrow` | 12/16, 0.16em, uppercase | 600 | Eyebrows |
| `caption` | 12/16 | 500 | Price tags, notes, review sources |

### Hero headline treatment
White to `#C4ECF2` left to right gradient on the text, over the scrimmed photo. Max width 680px for heading and subline, with a line break where the thought breaks ("Step off our deck / and onto the reef.").

### Rules
- Prices use tabular figures so columns line up.
- Headings balance, body copy is pretty wrapped; no single word on a last line.

---

## 4. Spacing and layout

Same scale and layout as the shared system: only 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96px. Container 1280px including 64px side padding (24px on phones). Sections 96px top and bottom (64px on phones).

### Grids
- Services: 3 columns desktop, 2 tablet, 1 phone; 24px gap (16px phone).
- Why (features): 4 columns desktop, 2 tablet, 1 phone.
- Pricing: 3 columns desktop, 1 below; cards stretch to equal height with the "Included" panel pinned to the bottom.
- Gallery: 4 column mosaic on desktop, the lead photo spans 2 columns and 2 rows; 2 columns on phones with the lead photo full width and square.

---

## 5. Radius

| Element | Radius |
|---|---|
| Service columns, feature cards, price groups, testimonials, form panel, About photo | `rounded-3xl` (24px) |
| FAQ items, gallery photos, "Included" panel, feature icon chip | `rounded-2xl` (16px) |
| Buttons | `rounded-xl` (12px) |
| Inputs | `rounded-lg` (8px) |
| Nav pill, nav CTA, logo, avatars | `rounded-full` |

---

## 6. Elevation and borders

- Cards on white get a 1px `line-subtle` border all the way around plus a soft navy shadow: `0 1px 2px rgb(11 37 69 / 0.06), 0 12px 32px rgb(11 37 69 / 0.08)` (`elevation-card` utility, set through `--elevation-card`).
- Glass panels: 1px `line-glass` border and a background blur.
- Never a border on one side of a card. Price rows use full width dividers inside the card, which are not card borders.

---

## 7. Components

All components are shared; this section lists what Passion Dive uses and how the theme dresses them.

### Navigation
White glass pill (`glass-nav`, `line-glass` border, blur) floating 24px from the top. Their round trident logo (32px) and "Passion Dive" in `body-strong`, six links in `label` `ink` (hover `accent`), then the mango "Plan your dive" pill. Phones: logo, CTA and menu button; the full height menu panel is white at 95% with blur and `heading-4` links.

### Buttons
| Variant | Style |
|---|---|
| Primary | `action` fill, `on-action` text, `button-md`, padding 12px 24px, `rounded-xl`, optional trailing arrow |
| Secondary (on photos) | Transparent, 1px `line-button` border, `media-ink` text, WhatsApp icon; hover border `media-accent` |
| Nav CTA | Primary colors, `button-sm`, padding 8px 16px, `rounded-full` |
| Text link | `body-strong`, `ink`, hover `accent`, trailing "→" |

States as in the shared spec: hover brightens the fill, active `scale(0.98)`, focus a 2px `accent` outline with 2px offset, disabled 40%, minimum height 44px.

### Service column
The shared service column, dressed by the theme. "Three ways into the water": three columns, 3 across from 1280px wide with 24px gaps, stacked below that with 32px gaps.
- Each column is one link to its sub page: min height 680px, `rounded-3xl`, card shadow, full bleed photo under `scrim-card`, padding 40px, content at the bottom.
- Content: title (`heading-4`, `media-ink`), description (`body`, `media-muted`), then a `line-photo` rule with the price on the left and the link text with "→" on the right, both `label-strong` `media-ink`. No "featured" tag on this site.
- Hover or keyboard focus: the photo scales to 1.04; the `scrim-card` layer lifts off the top of the photo, while the bottom 45%, behind the text, stays as dark as at rest; the link text turns `media-accent` and its "→" nudges 4px right.
- Press: the column scales to 0.98.
- Timings and reduced motion as in the shared spec §11.

### Feature card (Why dive with Passion)
`card` fill, `line-subtle` border, shadow, `rounded-3xl`, padding 32px, 16px gaps. A 48px `band` chip with a 24px Phosphor icon in `accent`, then the title (`heading-6`) and one or two lines of `body` `ink-muted`.

### Price group card
`card` fill, border and shadow, padding 32px. Title (`heading-6`) and who it's for (`body-sm`). Rows split by `line-subtle` dividers: label (`body-strong`) and an optional detail line on the left; price (`heading-6`, tabular) and a note (`caption`, `accent`) on the right. An "Included" panel in `band`, `rounded-2xl`, padding 24px, with `accent` check icons.

### Stat
`stat` number in `ink`, label in `body-sm` `ink-muted`. Only facts from the client: years since 2011, languages, boat dive sites, agencies.

### Testimonial card
`card` fill, border and shadow, `rounded-3xl`, padding 32px. Verbatim Google review in `quote`; name and "Google review · Translated from Korean" below.

### FAQ item
`<details>` on `card` with border and shadow, `rounded-2xl`. Question `title-2`, answer `body` `ink-muted`, rotating plus icon.

### Inquiry form
White glass panel (`glass-form`), `rounded-3xl`, padding 32px. Fields from their contact form plus what their FAQ asks for: Name and Email; "I'm interested in" (full width); Preferred date (optional) and Group size; Message (optional). Labels in `label` `glass-muted` above the field; inputs `control` fill with `line-strong` border. Errors inline under the field with the border in `action`. Success replaces the form: "Thanks, Ana. We'll reply to ana@example.com with availability and prices."

### Footer
`footer` navy, `footer-ink` headings, `footer-muted` links (hover `footer-accent`). Columns: brand line, Dive, Dive center, Visit us (address, both phones, email, hours). Bottom row: copyright; booking policy, privacy and social links.

---

## 8. Page structure: Home

| # | Section | Background | Notes |
|---|---|---|---|
| 1 | Hero | Photo + `scrim-hero` | Kontiki house reef photo; eyebrow, two line heading, subline, primary CTA, languages proof line |
| 2 | Services | `page` | "Three ways into the water": intro diving, fun diving, SSI courses, each with its starting price |
| 3 | Tagline | `page` | Their own line: "Feel the depth of the ocean, / not the barrier of language." Word by word reveal |
| 4 | Why (features) | `band` | Four reasons from their home page |
| 5 | Pricing | `page` | Three price groups, transfer and deposit footnotes, link to the booking policy |
| 6 | Reviews | `page` | Visible heading, four stats, three Google reviews |
| 7 | Our story | `band` | Shop front photo, history 2011 to 2018 |
| 8 | Gallery | `page` | Five photo mosaic: shop, tanks, deck, sunken bus, whale sharks |
| 9 | FAQ | `page` | Seven questions from their fun diving page and booking policy |
| 10 | Plan your dive (CTA) | Photo + `scrim-cta` | Banca boat photo; inquiry form; WhatsApp as the quieter option |
| 11 | Footer | `footer` | |

---

## 9. Iconography

Phosphor, Regular weight (Bold for the small check marks). 24px in feature chips, 20px in buttons, 16px in lists. Decorative icons are `aria-hidden`.

---

## 10. Imagery

- Only the client's own photos, stored in `public/clients/passion-dive/`. Never stock photos of identifiable people.
- Photos showing the old "Poseidon Dive" banner are left out, to avoid confusing the brand.
- Hero: wide, bright, water first; crop centered. Card photos are portrait and cropped toward the action (`focus` in the content file).
- The CTA background is decorative (`alt=""`); every other photo has descriptive alt text.
- TODO(asset): ask the client for higher resolution boat, whale shark and sunken bus photos (current files are 730px tall) and an SVG of the logo.

---

## 11. Motion

Shared motion: sections rise 32px and fade in once (700ms, `cubic-bezier(0.22, 1, 0.36, 1)`), the tagline reveals word by word, service columns zoom and brighten on hover or keyboard focus and scale to 0.98 when pressed, the menu links fade up 30ms apart (400ms total), the menu icon morphs. Reduced motion: fades only, tagline shown in full.

---

## 12. Copy style

- Sentence case for headings and buttons. No hyphens in copy we write ("all inclusive", "first timers", "Korean style"). Proper names keep theirs (Lapu-Lapu City), and review quotes stay verbatim.
- Every price is per person in pesos (₱), written as on the client's site.
- Primary action: "Plan your dive". Form submit: "Send inquiry".
- Calm, specific system messages; no exclamation marks in our copy.
- Banned words as in the shared spec.

---

## 13. Theme mapping

Tokens are defined once in `app/globals.css` (`@theme`, with the Talim Point values as defaults) and overridden for this client in `app/themes/passion-dive.css` under `:root:has([data-theme="passion-dive"])`. The client layout sets `data-theme` from the client slug. Edit this file first, then mirror the change in the theme file.
