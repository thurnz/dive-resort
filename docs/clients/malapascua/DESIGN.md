# DESIGN.md: Malapascua Exotic Island Dive Resort (redesign demo)

The visual specification for the Malapascua Exotic client demo at `/malapascua`. `AGENTS.md` covers how to build; this file covers how it looks.
Source: the client's current site, malapascua.net (content, logo and photos, read on 2026-12-25). Home follows the shared editorial layout (`docs/design/mockup-home.png`) in Malapascua Exotic's own colors, type and photos. Only Home is designed; sub pages are the shared placeholders.

Malapascua Exotic shares every component with the other client demos. What changes is the theme (this file, mapped in `app/themes/malapascua.css`), the content (`content/clients/malapascua.ts`) and which home sections are used, in what order.

If something you need is not defined here, use the nearest existing token and leave a `TODO(design):` comment. Do not invent new values.

---

## 1. Direction

**Mood:** first light. Up early, out by boat, and a thresher shark appears out of the blue. Then back to a warm beach resort with bamboo rooms and red tablecloths.

**Principles**
- **The shark leads.** The thresher is why people come, so it fills the first screen under a light scrim, with nothing competing.
- **Their red, used once.** The red of the "Exotic" wordmark and the dive flag, deepened so white text reads on it, is reserved for the primary action.
- **Cool, pale surfaces.** Misty blue whites keep the deep blue and warm evening photos in charge.
- **History is the proof.** First dive resort on the island, own house reef, a Project AWARE award. Dates and facts, not adjectives.
- **Show the rates.** Their dive rates are published only as an image; here they are real text.
- **Flat backgrounds.** The only gradient is on the hero heading text.

---

## 2. Color

Light theme. Token names are the shared semantic names every theme fills in (`app/globals.css`).

### Core palette

| Token | Hex | Palette | Use |
|---|---|---|---|
| `page` | `#F7F9FB` | first light | Page background |
| `band` | `#E9EFF4` | sea mist | Alternating bands (Why, Our story), "Good to know" panels, icon chips |
| `card` | `#FFFFFF` | white | Feature cards, price groups |
| `media-fallback` | `#16314F` | shoal | Behind photos while they load |
| `footer` | `#0A1420` | drop off | Footer |
| `ink` | `#0E1B2C` | deep water | Headings and primary text |
| `ink-muted` | `#47566A` | slate | Body copy |
| `accent` | `#1B5E8C` | open sea | Icons, notes, link hover, focus ring |
| `action` | `#C9151B` | exotic red | Primary action, error borders |
| `on-action` | `#FFFFFF` | white | Text on red |
| `highlight`, `media-accent`, `footer-accent` | `#FFD2BF` | sunrise | Link hover on photos and in the footer |

### On photos, glass and controls

| Token | Value |
|---|---|
| `media-ink` / `media-muted` | `#FFFFFF` / `#E3ECF4` (spray) |
| `glass-ink` / `glass-muted` | `#0E1B2C` / `#47566A` |
| `control` / `control-ink` / `control-placeholder` | `#FFFFFF` / `#0E1B2C` / `#647388` |
| `footer-ink`, `footer-heading` / `footer-muted` / `footer-line` | `#F7F9FB` / `#A9B8C8` / `rgb(255 255 255 / 0.12)` |

### Overlays, glass and lines

| Token | Value | Use |
|---|---|---|
| `scrim-hero` | `rgb(10 20 32 / 0.25)` | Hero. The photo is already deep blue |
| `scrim-card` | `rgb(10 20 32 / 0.6)` | Service column photos |
| `scrim-cta` | `rgb(10 20 32 / 0.6)` | CTA photo |
| `glass-nav` | `rgb(255 255 255 / 0.92)` | Plate behind the logo |
| `glass-card`, `glass-badge` | `rgb(255 255 255 / 0.94)` | "Since 1997" badge |
| `glass-form`, `glass-bar` | `rgb(255 255 255 / 0.97)` | Booking bar |
| `line-subtle` / `line`, `hairline`, `line-nav` / `line-glass` / `line-strong` | `rgb(14 27 44 / 0.08 / 0.12 / 0.1 / 0.24)` | Borders and dividers |
| `line-nav-media` / `line-photo` / `line-button` | `rgb(255 255 255 / 0.2 / 0.3 / 0.6)` | Rules and borders on photos |
| `heading-from` → `heading-to` | `#FFFFFF` → `#FFD2BF` | Hero heading |

### Image placeholders
None on Home. `placeholder-1` `#D9E3EC`, `placeholder-2` `#D2DEE8`, `placeholder-3` `#CBD9E5`, label `#44607A` (4.6:1 on the darkest).

### Rules
- Red is only for the primary action and the logo artwork. Never for text, icons or decoration.
- Contrast: `ink` on `page` 16.4:1; `ink-muted` on `page` 7.1:1, on `band` 6.5:1; `accent` on `page` 6.6:1, on `band` 6.0:1; white on `action` 5.8:1; `control-placeholder` 4.8:1; `footer-muted` 9.2:1.

---

## 3. Typography

**Archivo** for everything, self hosted through `next/font`: 400, 500 and 600 for text, 700 for display styles. A sturdy grotesque that stands up to the brush lettering of the logo without imitating it. No italics.

Sizes and line heights are the shared text styles in `app/globals.css`. Display styles map to `heading-1` (60/60, 36/40 on phones: hero, CTA, footer wordmark), `heading-2` (48/48, 30/36 on phones: section headings) and `heading-4` (30/36: service titles, stats, badge), at weight 700 with `-0.03em` tracking on the two largest.

Hero heading max width 680px, subline 560px, broken where the thought breaks. Prices use tabular figures.

---

## 4. Spacing and layout

The shared scale and editorial layout: container 1344px including 48px side padding (24px on phones), sections 96px top and bottom (64px on phones). Services 3 columns from 1280px, features 4 / 2 / 1, rates 3 / 1, gallery mosaic 4 columns on desktop and 2 on phones.

---

## 5. Radius

| Element | Radius |
|---|---|
| Service columns, feature cards, price groups, collage photos | `rounded-3xl` (24px) |
| Gallery photos, "Good to know" panel, icon chip | `rounded-2xl` (16px) |
| Buttons, logo plate | `rounded-xl` (12px) |
| Booking bar, inputs | `rounded-lg` (8px) |
| Nav CTA, collage badge | `rounded-full` |

---

## 6. Elevation and borders

Cards: 1px `line-subtle` border and `0 1px 2px rgb(14 27 44 / 0.05), 0 12px 32px rgb(14 27 44 / 0.07)`. Never a border on one side of a card.

---

## 7. Components

All components are shared; states and timings are as in the shared spec.

- **Navigation:** transparent editorial bar over the hero. The red "Exotic" wordmark sits on a `glass-nav` plate, because red on deep blue doesn't read. Six links and the red "Book your stay" pill.
- **Service columns:** Diving, Rooms, Food and drink.
- **Price groups:** own gear, rental gear, PADI courses, with a "Good to know" panel each. Extra charges are stated in the footnotes, not hidden.
- **Stats:** three dates and the number of dive sites. No reviews until the client supplies them.
- **Our story collage:** beach and outrigger boat, with a cuttlefish on a sunken jeep from the house reef.
- **Booking bar:** arrival, departure, guests, certification, email. WhatsApp and phone sit under it.
- **Footer:** "Malapascua Exotic" as the large wordmark.

---

## 8. Page structure: Home

| # | Section | Background |
|---|---|---|
| 1 | Hero: thresher shark | Photo + `scrim-hero` |
| 2 | Tagline, in the client's own words | `page` |
| 3 | Services | `page` |
| 4 | Why Exotic | `band` |
| 5 | Rates, 2026 to 2027 | `page` |
| 6 | Stats | `page` |
| 7 | Our story | `band` |
| 8 | Gallery: day trips and marine life | `page` |
| 9 | FAQ | `page` |
| 10 | Book your stay | Photo + `scrim-cta` |
| 11 | Footer | `footer` |

---

## 9. Iconography

Phosphor, Regular weight (Bold for small check marks), decorative icons `aria-hidden`.

---

## 10. Imagery

- Only the client's own photos, in `public/clients/malapascua/`. Not reused: course banners with logos printed on them, transfer vehicle and airport stock images.
- The house reef photo is 726px wide and the white tip shark photo 1000px; keep both in small slots. Both carry a photographer's mark.
- The generated favicon uses the "E" of their wordmark on white.
- The hero uses the `center-right` focus, so the shark's head stays in frame on phones.
- The CTA photo is decorative (`alt=""`).
- TODO(asset): ask for a vector logo, larger originals of those two photos, photographer permissions, and a portrait of the founders (the About Us banner doesn't say who is in it).

---

## 11. Motion

Shared motion only; reduced motion gets fades.

---

## 12. Copy style

- Sentence case, no exclamation marks, no hyphens in copy we write. Proper names keep their spelling (blue-ringed octopus).
- Prices in pesos with the ₱ sign, depths in meters.
- Primary action and form submit: "Book your stay".
- Banned words as in the shared spec ("world class", "unforgettable" and "paradise" included, although their site uses all three).

---

## 13. Theme mapping

Tokens are defined in `app/globals.css` and overridden in `app/themes/malapascua.css` under `:root:has([data-theme="malapascua"])`. Edit this file first, then mirror the change in the theme file.
