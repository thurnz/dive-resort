# DESIGN.md: Wall to Wall Diving (redesign demo)

The visual specification for the Wall to Wall Diving client demo at `/wall-to-wall`. `AGENTS.md` covers how to build; this file covers how it looks.
Source: the client's current site, walltowalldiving.com (content, logo mark and photos, read on 2026-12-15). There is no canvas mockup; this file is the design.

Wall to Wall shares every component with the other client demos. What changes is the theme (this file, mapped in `app/themes/wall-to-wall.css`), the content (`content/clients/wall-to-wall.ts`) and which home sections are used, in what order.

If something you need is not defined here, use the nearest existing token and leave a `TODO(design):` comment. Do not invent new values.

---

## 1. Direction

**Mood:** blue wall. The moment you drift over the edge of a Cayman wall and the reef drops away into deep blue. A boutique operation that takes small groups on big, comfortable boats: confident, unhurried, expert.

**Principles**
- **Deep blue, not black.** Surfaces are a deep navy taken from the water off the wall and the navy in their logo, so their underwater photos sit in a page the same color as the ocean around them.
- **One warm color.** Their logo's burnt orange, brightened to a tangerine that reads on navy, is reserved for the primary action. Orange is the only warm thing on the page, so "Reserve your dive" is always found.
- **Sky blue for detail.** A clear shallow-water blue marks eyebrows, prices, icons and focus.
- **Say the promise plainly.** Their own pillars, "Uncrowded. Unhurried. Unrivaled." and "Big boats, small groups", carry the page. Facts, not adjectives.
- **Show the rates.** They publish clear prices; they go on the home page as a full section.
- **Flat.** No background gradients and no card shadows; surfaces step up in lightness instead. The only gradient is on the hero heading text.

---

## 2. Color

Dark theme. Token names are the shared semantic names every theme fills in (`app/globals.css`); palette names are in brackets.

### Core palette

| Token | Hex | Palette | Use |
|---|---|---|---|
| `page` | `#07172D` | blue wall | Page background |
| `band` | `#0C2140` | drop off | Alternating section bands (Why, Our story), price "Included" panels, feature icon chips |
| `card` | `#112A4C` | mid water | Cards, FAQ items, price groups, inputs |
| `media-fallback` | `#0A2A52` | open blue | Behind hero and CTA photos while they load |
| `footer` | `#04101F` | night dive | Footer |
| `ink` | `#F2F6FB` | surface light | Primary text, headings, nav links |
| `ink-muted` | `#A8B8CE` | haze | Body copy, captions, card descriptions |
| `accent` | `#6CC6F2` | shallow blue | Eyebrows, prices and notes, link hover, focus ring, icons |
| `action` | `#F08A3C` | wall to wall orange | Primary action only (buttons, nav CTA), error borders. Their logo orange (`#C85000`) brightened for a dark page |
| `on-action` | `#07172D` | blue wall | Text on orange. White on orange fails contrast (2.5:1); navy passes at 7.2:1 |
| `highlight` | `#FFC27A` | sunset | Guarantee line on the CTA photo |

### On photos, glass and controls

| Token | Value | Use |
|---|---|---|
| `media-ink` | `#FFFFFF` | Headings on photos, secondary button text |
| `media-muted` | `#DDE7F3` (spray) | Sublines and proof text on photos |
| `media-accent` | `#6CC6F2` | Hero eyebrow, secondary button hover border |
| `glass-ink` | `#F2F6FB` | Text on navy glass (service card caption, booking form) |
| `glass-muted` | `#C4D1E2` | Descriptions and form labels on glass |
| `control` | `#112A4C` | Input and select fill |
| `control-ink` | `#F2F6FB` | Input text |
| `control-placeholder` | `#8798B0` | Placeholder text |
| `footer-ink` | `#F2F6FB` | Footer brand and column headings |
| `footer-muted` | `#9DAEC6` | Footer links and text |
| `footer-accent` | `#6CC6F2` | Footer link hover |
| `footer-line` | `rgb(242 246 251 / 0.1)` | Footer divider |

### Overlays, glass and lines

| Token | Value | Use |
|---|---|---|
| `scrim-hero` | `rgb(4 16 31 / 0.5)` | Flat navy layer over the hero photo. The eagle ray photo is already deep blue, so 50% is enough |
| `scrim-cta` | `rgb(4 16 31 / 0.7)` | Flat layer over the CTA aerial |
| `glass-nav` | `rgb(7 23 45 / 0.7)` | Nav pill, with background blur |
| `glass-card` | `rgb(7 23 45 / 0.8)` | Service card caption panel |
| `glass-form` | `rgb(7 23 45 / 0.88)` | Booking form panel |
| `line-subtle` | `rgb(242 246 251 / 0.08)` | Card borders, price row dividers |
| `line` | `rgb(242 246 251 / 0.1)` | Dividers |
| `line-glass` | `rgb(242 246 251 / 0.14)` | Glass panel borders |
| `line-strong` | `rgb(242 246 251 / 0.22)` | Input borders |
| `line-button` | `rgb(242 246 251 / 0.4)` | Secondary button border on photos |
| `heading-from` → `heading-to` | `#FFFFFF` → `#A9DCF6` | Hero heading text gradient, white into shallow blue |

### Image placeholders
Only for slots without a client photo (none on Home today): `placeholder-1` `#13304F`, `placeholder-2` `#15304F`, `placeholder-3` `#193758`, label `#93A9C4` (5.6:1).

### Rules
- Orange is only for the primary action. Never for text, icons or decoration. The diver logo mark keeps their brand orange as artwork.
- Text contrast checked: `ink` on `page` 16.6:1, on `band` 14.8:1, on `card` 13.3:1; `ink-muted` 8.9:1 / 8.0:1 / 7.1:1; `accent` 9.4:1 / 8.4:1 / 7.5:1; `on-action` on `action` 7.2:1; `control-placeholder` on `control` 4.9:1; `footer-muted` on `footer` 8.5:1.

---

## 3. Typography

**Fonts**, self hosted through `next/font`:
- **Sora** SemiBold 600 for display: `heading-1`, `heading-2`, `heading-4`, `stat` and the nav wordmark. A crisp geometric sans with a technical edge, like a dive computer readout.
- **Source Sans 3** Regular 400, Medium 500 and SemiBold 600 for everything else. Clear and compact, good for rate tables.

No italics, nothing heavier than 600. Their logo's condensed lettering isn't reused; the name is set in Sora.

### Text styles
Shared with every theme (`app/globals.css`), same names, sizes and line heights as the Talim Point spec. Theme variables set for this client: `--font-display` (Sora), `--font-logo` (the nav wordmark uses the display face) and `--display-tracking` (`-0.025em`; Sora sets wide at large sizes).

| Style | Size / line height | Font, weight | Use |
|---|---|---|---|
| `heading-1` | 60/60 (36/40 on phones) | Sora 600 | Hero, tagline, CTA heading, page titles |
| `heading-2` | 48/48 (30/36 on phones) | Sora 600 | Section headings |
| `heading-4` | 30/36 | Sora 600 | Service card titles, mobile menu links |
| `heading-6` | 20/28 | Source Sans 600 | Feature titles, price group titles, prices, form title |
| `stat` | 60/60 (48 on phones) | Sora 600 | Stat numbers |
| `title-2` | 18/28 | Source Sans 600 | FAQ questions |
| `body-lg` | 18/28 | Source Sans 400 | Hero and CTA sublines |
| `body` | 16/24 | Source Sans 400 | Body copy |
| `body-strong` | 16/24 | Source Sans 600 (wordmark: Sora 600) | Price row labels, logo |
| `body-sm` | 14/20 | Source Sans 400 | Descriptions, footnotes, footer |
| `label` / `label-strong` | 14/20 | Source Sans 500 / 600 | Nav links, form labels, "Included" |
| `eyebrow` | 12/16, 0.16em, uppercase | Source Sans 600 | Eyebrows |
| `caption` | 12/16 | Source Sans 500 | Price notes |

### Hero headline treatment
White to `#A9DCF6` left to right on the text, over the scrimmed photo. Max width 680px for heading and subline, with the break where the thought breaks ("Big boats. / Small groups.").

### Rules
- Prices use tabular figures so columns line up.
- Headings balance, body copy is pretty wrapped; no single word on a last line.

---

## 4. Spacing and layout

Same scale and layout as the shared system: only 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96px. Container 1280px including 64px side padding (24px on phones). Sections 96px top and bottom (64px on phones).

### Grids
- Services: 3 columns desktop, 2 tablet, 1 phone; 24px gap (16px phone).
- Why (features): 4 columns desktop, 2 tablet, 1 phone.
- Rates: 3 columns desktop, 1 below; cards stretch to equal height with the "Included" panel pinned to the bottom.
- Stats: 4 columns desktop, 2 on phones.
- Gallery: 4 column mosaic on desktop, the lead photo spans 2 columns and 2 rows; 2 columns on phones with the lead photo full width and square.

---

## 5. Radius

| Element | Radius |
|---|---|
| Cards, feature cards, price groups, form panel, Our story photo | `rounded-3xl` (24px) |
| Service caption panel (8px inset), FAQ items, gallery photos, "Included" panel, feature icon chip | `rounded-2xl` (16px) |
| Buttons | `rounded-xl` (12px) |
| Inputs | `rounded-lg` (8px) |
| Nav pill, nav CTA, logo mark | `rounded-full` |

---

## 6. Elevation and borders

- Flat: no card shadows. Depth comes from the surface steps `page` → `band` → `card`, plus a 1px `line-subtle` border on cards.
- Glass panels: 1px `line-glass` border and a background blur.
- Never a border on one side of a card. Price rows use full width dividers inside the card, which are not card borders.

---

## 7. Components

All components are shared; this section lists what Wall to Wall uses and how the theme dresses them.

### Navigation
Navy glass pill (`glass-nav`, `line-glass` border, blur) floating 24px from the top. Their diver mark in orange (32px), the wordmark "Wall to Wall" in Sora 600, six links in `label` `ink` (hover `accent`), then the orange "Reserve your dive" pill. Phones: mark, wordmark, CTA and menu button; the full height menu panel is `page` at 95% with blur and `heading-4` links.

### Buttons
| Variant | Style |
|---|---|
| Primary | `action` fill, `on-action` (navy) text, `button-md`, padding 12px 24px, `rounded-xl`, optional trailing arrow |
| Secondary (on photos) | Transparent, 1px `line-button` border, `media-ink` text, phone icon; hover border `media-accent` |
| Nav CTA | Primary colors, `button-sm`, padding 8px 16px, `rounded-full` |
| Text link | `body-strong`, `ink`, hover `accent`, trailing "→" |

States as in the shared spec: hover brightens the fill, active `scale(0.98)`, focus a 2px `accent` outline with 2px offset, disabled 40%, minimum height 44px.

### Service card
Full bleed photo, min height 520px, `rounded-3xl`. Navy glass caption: fact line (`caption`, `accent`), title (`heading-4`), description (`body-sm`, `glass-muted`), link text. The photo scales to 1.04 on hover.

### Feature card (Why Wall to Wall)
`card` fill, `line-subtle` border, `rounded-3xl`, padding 32px, 16px gaps. A 48px `band` chip with a 24px Phosphor icon in `accent` (users three, timer, van, camera), then the title (`heading-6`) and one or two lines of `body` `ink-muted`.

### Price group card
`card` fill and border, padding 32px. Three groups from their Rates page: boat dives, dive packages and PADI courses. Rows: what it is (`body-strong`) with a detail line where it helps; the price (`heading-6`, tabular) with a note when the price is per unit. An "Included" panel in `band` with `accent` check icons.

### Stats (Small by design)
`stat` number in `ink`, label in `body-sm` `ink-muted`. Four facts from their site: founding year, maximum group size, boats and moored sites. No testimonials until the client supplies current reviews; the section then shows them in the shared testimonial card.

### FAQ item
`<details>` on `card` with border, `rounded-2xl`. Question `title-2`, answer `body` `ink-muted`, rotating plus icon.

### Booking form
Navy glass panel (`glass-form`), `rounded-3xl`, padding 32px. The shared booking form, titled "Reserve your dive": First dive day and Last dive day; Divers (1 to 8, their maximum per boat); Certification (including "Not certified yet" for Discover Scuba); Email. Labels in `label` `glass-muted`; inputs `control` fill with `line-strong` border. Errors inline under the field with the border in `action`. Success replaces the form.

### Footer
`footer` night dive, `footer-ink` headings, `footer-muted` links (hover `footer-accent`). Columns: brand line, Dive with us, Plan your trip, Visit us (shop address, phone, email). Bottom row: copyright; policies and social links (Facebook, Instagram).

---

## 8. Page structure: Home

| # | Section | Background | Notes |
|---|---|---|---|
| 1 | Hero | Photo + `scrim-hero` | Eagle ray passing the wall; eyebrow, "Big boats. / Small groups.", subline, primary CTA, free pickup proof line |
| 2 | Services | `page` | Boat diving, PADI courses, private charters |
| 3 | Tagline | `page` | Their pillars: "Uncrowded. Unhurried. / Unrivaled." Word by word reveal |
| 4 | Why (features) | `band` | Four reasons from their About, Boats and Boat diving pages |
| 5 | Rates | `page` | Boat dives, dive packages, PADI courses |
| 6 | Small by design (stats) | `page` | Visible heading, four facts, no testimonials yet |
| 7 | Our story | `band` | Giles' portrait; founded 2001 by Giles and Deanna |
| 8 | Gallery | `page` | Kittiwake jacks, hawksbill, brittle star, cleaner shrimp, eagle ray |
| 9 | FAQ | `page` | Eight questions answered from their pages |
| 10 | Reserve your dive (CTA) | Photo + `scrim-cta` | Aerial of Chelonia over the Kittiwake; booking form; phone as the quieter option |
| 11 | Footer | `footer` | |

---

## 9. Iconography

Phosphor, Regular weight (Bold for small check marks). 24px in feature chips, 20px in buttons, 16px in lists. Decorative icons are `aria-hidden`.

---

## 10. Imagery

- Only the client's own photos, stored in `public/clients/wall-to-wall/`. Their site also uses a few stock style images (the "discover", "advance" and "water" course banners) and a theme template logo; none of those are reused.
- Most of their photos are 2560px or larger: the hero uses the eagle ray on the wall at 1920px, cropped to keep the ray in frame on phones.
- Logo mark: their 512px favicon diver silhouette, recolored to `#F08A3C` and padded so the round crop never clips the fins (`diver-mark.png`). Their full logo file is 113px wide and isn't used; the name is set in type beside the mark. The generated favicon and Open Graph image use the same mark on `footer`.
- The CTA background (aerial of Chelonia over the Kittiwake) is decorative (`alt=""`) and softened slightly under its 70% scrim. Every other photo has descriptive alt text.
- TODO(asset): ask the client for a vector logo, crew photos for Steve, Fredrikke and Matt at the same size as Giles', and photographer credits for the watermarked reef shots.

---

## 11. Motion

Shared motion: sections rise 32px and fade in once (700ms, `cubic-bezier(0.22, 1, 0.36, 1)`), the tagline reveals word by word, service photos scale on hover, the menu icon morphs. Reduced motion: fades only, tagline shown in full.

---

## 12. Copy style

- Sentence case for headings and buttons. No hyphens in copy we write ("2 tank dive", "multi day", "custom built"). Proper names keep their spelling (Wall to Wall Diving, Seven Mile Beach, Kittiwake, Stingray City).
- Depths and boat lengths in feet, prices in US dollars, as the client writes them.
- Primary action: "Reserve your dive". Form submit: "Reserve your dive" as well, so the button does what it says.
- Calm, specific system messages; no exclamation marks in our copy (the client's site uses many; we don't carry them over).
- Banned words as in the shared spec.

---

## 13. Theme mapping

Tokens are defined once in `app/globals.css` (`@theme`, with the Talim Point values as defaults) and overridden for this client in `app/themes/wall-to-wall.css` under `:root:has([data-theme="wall-to-wall"])`. The client layout sets `data-theme` from the client slug. Edit this file first, then mirror the change in the theme file.
