# DESIGN.md: Cebu Seaview Dive Resort (redesign demo)

The visual specification for the Cebu Seaview client demo at `/cebu-seaview`. `AGENTS.md` covers how to build; this file covers how it looks.
Source: the client's current site, cebu-seaview.com (content, logo and photos, read on 2026-12-25). Home follows the shared editorial layout (`docs/design/mockup-home.png`) in Cebu Seaview's own colors, type and photos. Only Home is designed; sub pages are the shared placeholders.

Cebu Seaview shares every component with the other client demos. What changes is the theme (this file, mapped in `app/themes/cebu-seaview.css`), the content (`content/clients/cebu-seaview.ts`) and which home sections are used, in what order.

If something you need is not defined here, use the nearest existing token and leave a `TODO(design):` comment. Do not invent new values.

---

## 1. Direction

**Mood:** sunset side. A quiet resort on Cebu's west coast: turquoise reef in the day, a low orange sun over the Tañon Strait in the evening.

**Principles**
- **Show how close the reef is.** Their drone photo has reef, dive boats, pool and rooms in one frame. It opens the page and carries the headline.
- **The sun is the button.** The orange of the sun in their logo is reserved for the primary action.
- **Warm paper, cool photos.** Linen and peach surfaces against blue and turquoise photography.
- **Prices up front.** Rooms, dives and courses side by side, with extra charges in plain sight.
- **Real guests.** Reviews are quoted as published on their site.
- **Flat backgrounds.** The only gradient is on the hero heading text.

---

## 2. Color

Light theme. Token names are the shared semantic names every theme fills in (`app/globals.css`).

### Core palette

| Token | Hex | Palette | Use |
|---|---|---|---|
| `page` | `#FFFDFB` | linen | Page background |
| `band` | `#FDF0E3` | afterglow | Alternating bands (Why, About), "Included" panels, icon chips |
| `card` | `#FFFFFF` | white | Feature cards, price groups |
| `media-fallback` | `#1F6F74` | reef flat | Behind photos while they load |
| `footer` | `#122130` | nightfall | Footer |
| `ink` | `#17293B` | deep navy | Headings and primary text |
| `ink-muted` | `#50606F` | slate | Body copy |
| `accent` | `#A84508` | ember | Icons, quote mark, link hover, focus ring |
| `action` | `#FF9D1E` | seaview sun | Primary action |
| `on-action` | `#17293B` | deep navy | Text on orange. White on orange fails contrast |
| `highlight`, `media-accent`, `footer-accent` | `#FFC678` | low sun | Link hover on photos and in the footer |

### On photos, glass and controls

| Token | Value |
|---|---|
| `media-ink` / `media-muted` | `#FFFFFF` / `#F3EDE6` (sea haze) |
| `glass-ink` / `glass-muted` | `#17293B` / `#50606F` |
| `control` / `control-ink` / `control-placeholder` | `#FFFFFF` / `#17293B` / `#687582` |
| `footer-ink`, `footer-heading` / `footer-muted` / `footer-line` | `#FFFDFB` / `#B3C0CC` / `rgb(255 255 255 / 0.12)` |

### Overlays, glass and lines

| Token | Value | Use |
|---|---|---|
| `scrim-hero` | `rgb(12 32 46 / 0.52)` | Hero. The water is bright, so the text needs it |
| `scrim-card` | `rgb(12 32 46 / 0.58)` | Service column photos |
| `scrim-cta` | `rgb(12 32 46 / 0.4)` | CTA photo, already dark |
| `glass-nav` | `rgb(255 253 251 / 0.94)` | Plate behind the logo |
| `glass-card`, `glass-badge` | `rgb(255 253 251 / 0.95)` | "PADI 5 Star" badge |
| `glass-form`, `glass-bar` | `rgb(255 253 251 / 0.97)` | Booking bar |
| `line-subtle` / `line`, `hairline`, `line-nav` / `line-glass` / `line-strong` | `rgb(23 41 59 / 0.08 / 0.12 / 0.1 / 0.24)` | Borders and dividers |
| `line-nav-media`, `line-photo` / `line-button` | `rgb(255 255 255 / 0.3 / 0.6)` | Rules and borders on photos |
| `heading-from` → `heading-to` | `#FFFFFF` → `#FFD9A3` | Hero heading |

### Image placeholders
None on Home. `placeholder-1` `#FBE7D3`, `placeholder-2` `#F8E0C7`, `placeholder-3` `#F5D9BC`, label `#7A4A22` (5.5:1 on the darkest).

### Rules
- Bright orange is only for the primary action and the logo artwork. Small accents use the darker ember.
- Contrast: `ink` on `page` 14.6:1; `ink-muted` on `page` 6.4:1, on `band` 5.8:1; `accent` on `page` 5.9:1, on `band` 5.3:1; `on-action` on `action` 7.1:1; `control-placeholder` 4.7:1; `footer-muted` 8.8:1.

---

## 3. Typography

**Outfit** for everything, self hosted through `next/font`: 400, 500 and 600. A round geometric sans that picks up the circle of the sun in their logo. No italics, nothing heavier than 600.

Sizes and line heights are the shared text styles in `app/globals.css`. Display styles map to `heading-1` (60/60, 36/40 on phones: hero, CTA, footer wordmark), `heading-2` (48/48, 30/36 on phones: section headings) and `heading-4` (30/36: service titles, featured review, stats, badge), at weight 600 with `-0.02em` tracking on the two largest.

Hero heading max width 680px, subline 560px, broken where the thought breaks. Prices use tabular figures.

---

## 4. Spacing and layout

The shared scale and editorial layout: container 1344px including 48px side padding (24px on phones), sections 96px top and bottom (64px on phones). Services 3 columns from 1280px, features 4 / 2 / 1, rates 3 / 1, gallery mosaic 4 columns on desktop and 2 on phones.

---

## 5. Radius

| Element | Radius |
|---|---|
| Service columns, feature cards, price groups, collage photos | `rounded-3xl` (24px) |
| Gallery photos, "Included" panel, icon chip | `rounded-2xl` (16px) |
| Logo plate | `rounded-xl` (12px) |
| Booking bar, inputs | `rounded-lg` (8px) |
| Buttons, nav CTA, collage badge | `rounded-full` |

---

## 6. Elevation and borders

Cards: 1px `line-subtle` border and `0 1px 2px rgb(23 41 59 / 0.05), 0 12px 32px rgb(120 70 20 / 0.08)`. Never a border on one side of a card.

---

## 7. Components

All components are shared; states and timings are as in the shared spec.

- **Navigation:** transparent editorial bar over the hero. Their logo has black lettering, so it sits on a `glass-nav` plate. Six links and the orange "Make a reservation" pill.
- **Service columns:** Rooms, Diving, Learn to dive, each with its starting price.
- **Price groups:** rooms, dives, PADI courses, with an "Included" panel each. Charges that aren't included are in the footnotes.
- **Reviews:** one featured review beside four facts, two smaller reviews below. No star rating: their site doesn't publish one.
- **About collage:** the infinity pool with two divers at sunset, and a "PADI 5 Star" badge.
- **Booking bar:** check in, check out, guests, certification, email. Phone number under it.
- **Footer:** "Cebu Seaview" as the large wordmark.

---

## 8. Page structure: Home

| # | Section | Background |
|---|---|---|
| 1 | Hero: resort and reef from above | Photo + `scrim-hero` |
| 2 | Tagline | `page` |
| 3 | Services | `page` |
| 4 | Why Cebu Seaview | `band` |
| 5 | Rates | `page` |
| 6 | Reviews and facts | `page` |
| 7 | About | `band` |
| 8 | Gallery | `page` |
| 9 | FAQ | `page` |
| 10 | Make a reservation | Photo + `scrim-cta` |
| 11 | Footer | `footer` |

---

## 9. Iconography

Phosphor, Regular weight (Bold for small check marks), decorative icons `aria-hidden`.

---

## 10. Imagery

- Only photos from the client's own site, in `public/clients/cebu-seaview/`. Not reused: the watercolor clip art, the spa photo (the spa isn't open) and the turtle portrait with a photographer's watermark.
- Most photos are 1000px wide. They hold up in the service columns and gallery, but look soft on large high density screens.
- The generated favicon uses their logo on white.
- The hero uses the `left` focus, so the text sits over open water and never over the white dive boats. Phones show mostly reef.
- The CTA photo is decorative (`alt=""`).
- TODO(asset): ask for originals at 2000px or more, above all the balcony, turtle and pool training photos, and a vector logo.

---

## 11. Motion

Shared motion only; reduced motion gets fades.

---

## 12. Copy style

- Sentence case, no exclamation marks and no hyphens in copy we write. Guest reviews are quoted as written.
- Prices as "PHP 4,700", depths and distances in meters.
- Primary action and form submit: "Make a reservation".
- Banned words as in the shared spec.

---

## 13. Theme mapping

Tokens are defined in `app/globals.css` and overridden in `app/themes/cebu-seaview.css` under `:root:has([data-theme="cebu-seaview"])`. Edit this file first, then mirror the change in the theme file.
