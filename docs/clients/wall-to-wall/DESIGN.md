# DESIGN.md: Wall to Wall Diving (redesign demo)

The visual specification for the Wall to Wall Diving client demo at `/wall-to-wall`. `AGENTS.md` covers how to build; this file covers how it looks.
Source: the client's current site, walltowalldiving.com (content, logo mark and photos, read on 2026-12-15). Home follows the shared editorial layout (`docs/design/mockup-home.png`) in Wall to Wall's own colors, type and photos.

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
| `card` | `#112A4C` | mid water | Cards, price groups, inputs |
| `media-fallback` | `#0A2A52` | open blue | Behind hero and CTA photos while they load |
| `footer` | `#04101F` | night dive | Footer |
| `ink` | `#F2F6FB` | surface light | Primary text, headings, nav links |
| `ink-muted` | `#A8B8CE` | haze | Body copy, captions, card descriptions |
| `accent` | `#6CC6F2` | shallow blue | Prices and notes, link hover, focus ring, icons, the collage badge label |
| `action` | `#F08A3C` | wall to wall orange | Primary action only (buttons, nav CTA), error borders. Their logo orange (`#C85000`) brightened for a dark page |
| `on-action` | `#07172D` | blue wall | Text on orange. White on orange fails contrast (2.5:1); navy passes at 7.2:1 |
| `highlight` | `#FFC27A` | sunset | Not used on Home in the editorial layout |

### On photos, glass and controls

| Token | Value | Use |
|---|---|---|
| `media-ink` | `#FFFFFF` | Headings on photos, secondary button text |
| `media-muted` | `#DDE7F3` (spray) | Sublines and proof text on photos |
| `media-accent` | `#6CC6F2` | Service column link text on hover, secondary button hover border |
| `glass-ink` | `#F2F6FB` | Text on navy glass (booking bar) |
| `glass-muted` | `#C4D1E2` | Form labels on glass |
| `control` | `#112A4C` | Input and select fill |
| `control-ink` | `#F2F6FB` | Input text |
| `control-placeholder` | `#8798B0` | Placeholder text |
| `footer-ink` | `#F2F6FB` | Footer wordmark and column headings (`footer-heading`) |
| `footer-muted` | `#9DAEC6` | Footer links and text |
| `footer-accent` | `#6CC6F2` | Footer link hover |
| `footer-line` | `rgb(242 246 251 / 0.1)` | Footer divider |

### Overlays, glass and lines

| Token | Value | Use |
|---|---|---|
| `scrim-hero` | `rgb(4 16 31 / 0.5)` | Flat navy layer over the hero photo. The eagle ray photo is already deep blue, so 50% is enough |
| `scrim-card` | `rgb(4 16 31 / 0.5)` | Layer over service column photos (same as `scrim-hero`) |
| `scrim-cta` | `rgb(4 16 31 / 0.7)` | Flat layer over the CTA aerial |
| `glass-nav` | `rgb(7 23 45 / 0.7)` | Not used in the editorial layout (the nav is a transparent bar) |
| `glass-card` | `rgb(7 23 45 / 0.8)` | Our story collage badge ("Since 2001"), set as `glass-badge` |
| `glass-form` | `rgb(7 23 45 / 0.88)` | Booking bar on the CTA photo, set as `glass-bar` |
| `line-subtle` | `rgb(242 246 251 / 0.08)` | Card borders, price row dividers |
| `line` | `rgb(242 246 251 / 0.1)` | Dividers, hairlines in the stats and FAQ lists, the nav rule |
| `line-glass` | `rgb(242 246 251 / 0.14)` | Glass panel borders; the nav rule over the hero photo (`line-nav-media`) |
| `line-strong` | `rgb(242 246 251 / 0.22)` | Input borders; the price rule inside service columns (`line-photo`) |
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
Shared with every theme (`app/globals.css`), same names, sizes and line heights as the Talim Point spec. Theme variables set for this client: `--font-display` (Sora), `--font-logo` (the nav wordmark uses the display face) and `--display-tracking` (`-0.025em`; Sora sets wide at large sizes). The editorial home's display styles map onto these: `display-1` and the footer wordmark → `heading-1`, `display-2` → `heading-2`, `display-3` and `display-4` → `heading-4`, all with the same tracking.

| Style | Size / line height | Font, weight | Use |
|---|---|---|---|
| `heading-1` | 60/60 (36/40 on phones) | Sora 600 | Hero, tagline, CTA heading, footer wordmark, page titles |
| `heading-2` | 48/48 (30/36 on phones) | Sora 600 | Section headings |
| `heading-4` | 30/36 | Sora 600 | Service column titles, stat values, collage badge number, mobile menu links |
| `heading-6` | 20/28 | Source Sans 600 | Feature titles, price group titles, prices, form title |
| `stat` | 60/60 (48 on phones) | Sora 600 | Stat numbers on sub pages |
| `title-2` | 18/28 | Source Sans 600 | FAQ questions |
| `body-lg` | 18/28 | Source Sans 400 | Hero and CTA sublines |
| `body` | 16/24 | Source Sans 400 | Body copy |
| `body-strong` | 16/24 | Source Sans 600 (wordmark: Sora 600) | Price row labels, logo |
| `body-sm` | 14/20 | Source Sans 400 | Descriptions, footnotes, footer |
| `label` / `label-strong` | 14/20 | Source Sans 500 / 600 | Nav links, form labels, "Included" |
| `eyebrow` | 12/16, 0.16em, uppercase | Source Sans 600 | Footer column headings, booking bar labels, the collage badge label. The editorial home sections have no eyebrows |
| `caption` | 12/16 | Source Sans 500 | Price notes |

### Hero headline treatment
White to `#A9DCF6` left to right on the text, over the scrimmed photo. Max width 680px for heading and subline, with the break where the thought breaks ("Big boats. / Small groups.").

### Rules
- Prices use tabular figures so columns line up.
- Headings balance, body copy is pretty wrapped; no single word on a last line.

---

## 4. Spacing and layout

Same scale and layout as the shared system: only 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96px. Home follows the shared editorial layout (`docs/design/mockup-home.png`): container 1344px including 48px side padding (24px on phones). Sub pages keep the 1280px container. Sections 96px top and bottom (64px on phones).

### Grids
- Services: 3 tall columns from 1280px, stacked below; 16px gap.
- Why (features): 4 columns desktop, 2 tablet, 1 phone.
- Rates: 3 columns desktop, 1 below; cards stretch to equal height with the "Included" panel pinned to the bottom.
- Stats: heading left, four hairline rows right from 1024px; stacked below.
- Gallery: 4 column mosaic on desktop, the lead photo spans 2 columns and 2 rows; 2 columns on phones with the lead photo full width and square.

---

## 5. Radius

| Element | Radius |
|---|---|
| Service columns, feature cards, price groups, Our story collage photos | `rounded-3xl` (24px) |
| Gallery photos, "Included" panel, feature icon chip | `rounded-2xl` (16px) |
| Buttons | `rounded-xl` (12px) |
| Booking bar, inputs | `rounded-lg` (8px) |
| Nav CTA, logo mark, collage badge | `rounded-full` |

---

## 6. Elevation and borders

- Flat: no card shadows. Depth comes from the surface steps `page` → `band` → `card`, plus a 1px `line-subtle` border on cards.
- Glass panels: 1px `line-glass` border and a background blur.
- Never a border on one side of a card. Price rows use full width dividers inside the card, which are not card borders.

---

## 7. Components

All components are shared; this section lists what Wall to Wall uses and how the theme dresses them.

### Navigation
The shared editorial nav: a full width transparent bar over the hero, padding 24px 48px, bottom rule in `line-glass`. Their diver mark in orange (32px) and "Wall to Wall" in Sora 600 on the left; six links in `label` `ink` (hover `accent`) and the orange "Reserve your dive" pill on the right. Below 640px the pill hides (the hero's button is on the first screen); below 1024px the links move into the full height menu panel, `page` at 95% with blur and `heading-4` links.

### Buttons
| Variant | Style |
|---|---|
| Primary | `action` fill, `on-action` (navy) text, `button-md`, padding 12px 24px, `rounded-xl`, optional trailing arrow |
| Secondary (on photos) | Text link in `media-ink` with an underline, "Or call +1 345 916 6408" |
| Nav CTA | Primary colors, `button-sm`, padding 8px 16px, `rounded-full` |
| Text link | `body-strong`, `ink`, hover `accent`, trailing "→" |

States as in the shared spec: hover brightens the fill, active `scale(0.98)`, focus a 2px `accent` outline with 2px offset, disabled 40%, minimum height 44px.

### Service column
The shared service column. "Every side of the island, your way": a hairline above, heading left and intro right, then three columns.
- Each column is one link to its sub page: min height 680px, `rounded-3xl`, full bleed photo under `scrim-card`, padding 40px, content at the bottom.
- Content: title (`heading-4`, `media-ink`), description (`body`, `media-muted`), then a `line-photo` rule with the price or fact line on the left and the link text with "→" on the right, both `label-strong` `media-ink`.
- Hover or keyboard focus: the photo scales to 1.04; the `scrim-card` layer lifts off the top of the photo while the bottom 45%, behind the text, stays as dark as at rest; the link text turns `media-accent` and its "→" nudges 4px right. Press: the column scales to 0.98. Timings as in the shared spec §11.

### Feature card (Why Wall to Wall)
`card` fill, `line-subtle` border, `rounded-3xl`, padding 32px, 16px gaps. A 48px `band` chip with a 24px Phosphor icon in `accent` (users three, timer, van, camera), then the title (`heading-6`) and one or two lines of `body` `ink-muted`.

### Price group card
`card` fill and border, padding 32px. Three groups from their Rates page: boat dives, dive packages and PADI courses. Rows: what it is (`body-strong`) with a detail line where it helps; the price (`heading-6`, tabular) with a note when the price is per unit. An "Included" panel in `band` with `accent` check icons.

### Stats ("Small by design")
The shared proof section without reviews: the heading (`heading-2`) on the left, a list of four hairline rows on the right, label in `label` `ink-muted` and value in `heading-4` `ink`. Four facts from their site: founding year, maximum group size, boats and moored sites. No featured review or testimonials until the client supplies current reviews; add them in the shared layout then.

### Our story (collage)
Heading (`heading-2`), three paragraphs in `body` `ink-muted` and the "Meet the crew" link on the left. On the right, the shared collage: the boat deck photo wide at top right, Giles' portrait bottom left with an 8px `band` border, and a round badge on the wide photo's left edge: "Since" in `accent` over "2001" in `heading-4` `ink`, on `glass-badge` with an `accent` ring.

### FAQ
Heading (`heading-2`) on the left with a help line under it: "Still have a question? Contact us or call +1 345 916 6408." The phone number never wraps. Questions on the right as a hairline list of `<details>`, the first one open: question `title-2` `ink`, answer `body` `ink-muted`, a plus in `accent` that turns into a minus. Answers open and close as in the shared spec §11.

### Booking bar
On the CTA photo, centered under the heading and subline: the shared one row booking bar on navy glass (`glass-bar`, `line` border, blur, `rounded-lg`). Fields: First dive day and Last dive day; Divers (1 to 8, their maximum per boat); Certification (including "Not certified yet" for Discover Scuba); Email; then the orange "Reserve your dive" button. Field labels in `field-label` `ink-muted`, values in `body` `ink`; date pickers use the dark color scheme. On tablets the fields wrap into two columns and on phones they stack. Errors list under the bar, with the field label turning `accent`. Success replaces the bar with one calm sentence. Under the bar: "Free pickup from Seven Mile Beach hotels and condos. · Or call +1 345 916 6408".

### Footer
The shared editorial footer: "Wall to Wall Diving" as a large wordmark (`heading-1`, wrapping on phones) with the brand line under it. `footer` night dive, `footer-ink` headings, `footer-muted` links (hover `footer-accent`). Columns: brand line, Dive with us, Plan your trip, Visit us (shop address, phone, email). Bottom row: copyright; policies and social links (Facebook, Instagram).

---

## 8. Page structure: Home

| # | Section | Background | Notes |
|---|---|---|---|
| 1 | Hero | Photo + `scrim-hero` | Eagle ray passing the wall; "Big boats. / Small groups.", subline, primary CTA, free pickup proof line. No eyebrow in the editorial hero |
| 2 | Tagline | `page` | Their pillars: "Uncrowded. Unhurried. / Unrivaled." Word by word reveal |
| 3 | Services | `page` | Boat diving, PADI courses, private charters, as tall service columns |
| 4 | Why (features) | `band` | Four reasons from their About, Boats and Boat diving pages. Not in the mockup; kept from the client's content |
| 5 | Rates | `page` | Boat dives, dive packages, PADI courses. Not in the mockup; kept because their rates belong on Home (§1) |
| 6 | Stats | `page` | "Small by design": heading left, four stats right, no reviews yet |
| 7 | Our story (collage) | `band` | Founded 2001 by Giles and Deanna; boat deck and Giles' portrait; "Since 2001" badge |
| 8 | Gallery | `page` | Kittiwake jacks, hawksbill, brittle star, cleaner shrimp, eagle ray. Not in the mockup; kept from the client's content |
| 9 | FAQ | `page` | Eight questions answered from their pages |
| 10 | Reserve your dive (CTA) | Photo + `scrim-cta` | Aerial of Chelonia over the Kittiwake; centered heading and booking bar; phone as the quieter option |
| 11 | Footer | `footer` | Editorial footer with the large wordmark |

---

## 9. Iconography

Phosphor, Regular weight (Bold for small check marks). 24px in feature chips, 20px in buttons, 16px in lists. Decorative icons are `aria-hidden`.

---

## 10. Imagery

- Only the client's own photos, stored in `public/clients/wall-to-wall/`. Their site also uses a few stock style images (the "discover", "advance" and "water" course banners) and a theme template logo; none of those are reused.
- Most of their photos are 2560px or larger: the hero uses the eagle ray on the wall at 1920px, cropped to keep the ray in frame on phones.
- Logo mark: their 512px favicon diver silhouette, recolored to `#F08A3C` and padded so the round crop never clips the fins (`diver-mark.png`). Their full logo file is 113px wide and isn't used; the name is set in type beside the mark. The generated favicon and Open Graph image use the same mark on `footer`.
- The CTA background (aerial of Chelonia over the Kittiwake) is decorative (`alt=""`) and softened slightly under its 70% scrim. Every other photo has descriptive alt text.
- The boat deck photo appears twice on Home: in the Boat diving column and as the wide Our story photo. Every client photo is already in use; swap one out when the client sends more.
- TODO(asset): ask the client for a vector logo, crew photos for Steve, Fredrikke and Matt at the same size as Giles', and photographer credits for the watermarked reef shots.

---

## 11. Motion

Shared motion: sections rise 32px and fade in once (700ms, `cubic-bezier(0.22, 1, 0.36, 1)`), the tagline reveals word by word, service columns zoom and brighten on hover or keyboard focus and scale to 0.98 when pressed, FAQ answers open and close, the menu links fade up 30ms apart (400ms total), the menu icon morphs. Reduced motion: fades only, tagline shown in full.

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
