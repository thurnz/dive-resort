# DESIGN.md: CoCo View Resort (redesign demo)

The visual specification for the CoCo View Resort client demo at `/coco-view`. `AGENTS.md` covers how to build; this file covers how it looks.
Source: the client's current site, cocoviewresort.com (content and photos, read on 2026-12-15). There is no canvas mockup; this file is the design.

CoCo View shares every component with the other client demos. What changes is the theme (this file, mapped in `app/themes/coco-view.css`), the content (`content/clients/coco-view.ts`) and which home sections are used, in what order.

If something you need is not defined here, use the nearest existing token and leave a `TODO(design):` comment. Do not invent new values.

---

## 1. Direction

**Mood:** island editorial. A well loved resort that guests return to year after year, described like a feature in a good travel magazine: warm paper, deep reef teal type, serif headlines and big underwater photography.

**Principles**
- **The photography is the hero.** Their guests' and photographers' underwater images are excellent. Show them large, crop them well and keep the interface quiet around them.
- **Warm paper, teal ink.** Off white and sand surfaces, text in a deep reef teal, so the page feels sunlit but never clinical.
- **One warm color.** Hibiscus red, taken from the Honduran textiles in their rooms, is reserved for the primary action, so "Check availability" is always the warmest thing on screen.
- **Serif headlines, plain text.** A soft serif carries the headlines and the wordmark; everything else is a clean sans.
- **Show the rates.** CoCo View publishes clear package prices. They go on the home page as a full section, not behind a link.
- **Flat backgrounds.** No background gradients. The only gradient is on the hero heading text.

---

## 2. Color

Light theme. Token names are the shared semantic names every theme fills in (`app/globals.css`); palette names are in brackets.

### Core palette

| Token | Hex | Palette | Use |
|---|---|---|---|
| `page` | `#FBF8F2` | paper | Page background |
| `band` | `#F3ECDF` | sand | Alternating section bands (Why, Our story), price "Included" panels, feature icon chips |
| `card` | `#FFFFFF` | shell | Cards, FAQ items, testimonials, price groups |
| `media-fallback` | `#0F4C5C` | deep reef | Behind hero and CTA photos while they load |
| `footer` | `#0B3A45` | reef night | Footer |
| `ink` | `#0E3B45` | reef teal | Primary text, headings, nav links |
| `ink-muted` | `#4E6166` | coral stone | Body copy, captions, card descriptions |
| `accent` | `#0A7470` | lagoon | Eyebrows, prices and notes, link hover, focus ring, icons |
| `action` | `#C2412D` | hibiscus | Primary action only (buttons, nav CTA), error borders |
| `on-action` | `#FFFFFF` | shell | Text on hibiscus |
| `highlight` | `#F5C65B` | gold | Guarantee line on the CTA photo. A nod to the gold in their old logo |

### On photos, glass and controls

| Token | Value | Use |
|---|---|---|
| `media-ink` | `#FFFFFF` | Headings on photos (CTA), secondary button text |
| `media-muted` | `#E8F1F2` (spray) | Sublines and proof text on photos |
| `media-accent` | `#9FE3DD` (shallows) | Hero eyebrow, secondary button hover border |
| `glass-ink` | `#0E3B45` | Text on paper glass (service card caption, booking form) |
| `glass-muted` | `#3E5157` | Descriptions and form labels on glass |
| `control` | `#FFFFFF` | Input and select fill |
| `control-ink` | `#0E3B45` | Input text |
| `control-placeholder` | `#66777C` | Placeholder text |
| `footer-ink` | `#FBF8F2` | Footer brand and column headings |
| `footer-muted` | `#B9CCCF` | Footer links and text |
| `footer-accent` | `#9FE3DD` | Footer link hover |
| `footer-line` | `rgb(255 255 255 / 0.12)` | Footer divider |

### Overlays, glass and lines

| Token | Value | Use |
|---|---|---|
| `scrim-hero` | `rgb(8 40 48 / 0.6)` | Flat reef teal layer over the hero photo. 60% keeps white text above 5:1 over the bright sand at the bottom of the turtle photo |
| `scrim-cta` | `rgb(8 40 48 / 0.62)` | Flat layer over the CTA photo |
| `glass-nav` | `rgb(251 248 242 / 0.85)` | Nav pill, with background blur |
| `glass-card` | `rgb(251 248 242 / 0.92)` | Service card caption panel |
| `glass-form` | `rgb(251 248 242 / 0.97)` | Booking form panel |
| `line-subtle` | `rgb(14 59 69 / 0.08)` | Card borders, price row dividers |
| `line` | `rgb(14 59 69 / 0.12)` | Dividers |
| `line-glass` | `rgb(14 59 69 / 0.1)` | Glass panel borders |
| `line-strong` | `rgb(14 59 69 / 0.22)` | Input borders |
| `line-button` | `rgb(255 255 255 / 0.6)` | Secondary button border on photos |
| `heading-from` → `heading-to` | `#FFFFFF` → `#CDEDEA` | Hero heading text gradient |

### Image placeholders
Only for slots without a client photo (none on Home today): `placeholder-1` `#DDE9E6`, `placeholder-2` `#D3E3E0`, `placeholder-3` `#C8DCD8`, label `#3F6A6C`. Testimonial avatars use `placeholder-2`.

### Rules
- Hibiscus is only for the primary action. Never for text, icons or decoration.
- Text contrast checked: `ink` on `page` 11.5:1, on `band` 10.3:1, on `card` 12.1:1; `ink-muted` 6.1:1 / 5.5:1 / 6.5:1; `accent` 5.3:1 / 4.8:1 / 5.6:1; `on-action` on `action` 5.1:1; `control-placeholder` on `control` 4.7:1; `footer-muted` on `footer` 7.4:1.
- `highlight` is for use on photos only; it fails contrast on paper.

---

## 3. Typography

**Fonts**, self hosted through `next/font`:
- **Fraunces** SemiBold 600 for display: `heading-1`, `heading-2`, `heading-4`, `stat` and the nav wordmark. A soft, warm serif with an old style feel that suits a resort founded in 1982.
- **DM Sans** Regular 400, Medium 500 and SemiBold 600 for everything else.

No italics, nothing heavier than 600.

### Text styles
Shared with every theme (`app/globals.css`), same names, sizes and line heights as the Talim Point spec. Theme variables set for this client: `--font-display` (Fraunces), `--display-tracking` (`-0.01em`, a little looser than the sans themes because the serif is already tight), and `--font-logo` (the nav wordmark uses the display face).

| Style | Size / line height | Font, weight | Use |
|---|---|---|---|
| `heading-1` | 60/60 (36/40 on phones) | Fraunces 600 | Hero, tagline, CTA heading, page titles |
| `heading-2` | 48/48 (30/36 on phones) | Fraunces 600 | Section headings |
| `heading-4` | 30/36 | Fraunces 600 | Service card titles, mobile menu links |
| `heading-6` | 20/28 | DM Sans 600 | Feature titles, price group titles, prices, form title |
| `stat` | 60/60 (48 on phones) | Fraunces 600 | Stat numbers |
| `title-2` | 18/28 | DM Sans 600 | FAQ questions |
| `quote` | 18/28 | DM Sans 500 | Review quotes |
| `body-lg` | 18/28 | DM Sans 400 | Hero and CTA sublines |
| `body` | 16/24 | DM Sans 400 | Body copy |
| `body-strong` | 16/24 | DM Sans 600 (wordmark: Fraunces 600) | Price row labels, logo |
| `body-sm` | 14/20 | DM Sans 400 | Descriptions, footnotes, footer |
| `label` / `label-strong` | 14/20 | DM Sans 500 / 600 | Nav links, form labels, "Included" |
| `eyebrow` | 12/16, 0.16em, uppercase | DM Sans 600 | Eyebrows |
| `caption` | 12/16 | DM Sans 500 | Price notes, review sources |

### Hero headline treatment
White to `#CDEDEA` left to right on the text, over the scrimmed photo. Max width 680px for heading and subline, with the break where the thought breaks ("The reef starts / at your door.").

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
| Cards, feature cards, price groups, testimonials, form panel, Our story photo | `rounded-3xl` (24px) |
| Service caption panel (8px inset), FAQ items, gallery photos, "Included" panel, feature icon chip | `rounded-2xl` (16px) |
| Buttons | `rounded-xl` (12px) |
| Inputs | `rounded-lg` (8px) |
| Nav pill, nav CTA, avatars | `rounded-full` |

---

## 6. Elevation and borders

- Cards get a 1px `line-subtle` border plus a soft reef teal shadow: `0 1px 2px rgb(14 59 69 / 0.05), 0 12px 32px rgb(14 59 69 / 0.07)` (`elevation-card` utility, set through `--elevation-card`).
- Glass panels: 1px `line-glass` border and a background blur.
- Never a border on one side of a card. Price rows use full width dividers inside the card, which are not card borders.

---

## 7. Components

All components are shared; this section lists what CoCo View uses and how the theme dresses them.

### Navigation
Paper glass pill (`glass-nav`, `line-glass` border, blur) floating 24px from the top. The Phosphor waves mark in `accent` and the wordmark "CoCo View" in Fraunces 600, six links in `label` `ink` (hover `accent`), then the hibiscus "Check availability" pill. Their gold script logo is not used (see §10). Phones: wordmark, CTA and menu button; the full height menu panel is `page` at 95% with blur and `heading-4` links.

### Buttons
| Variant | Style |
|---|---|
| Primary | `action` fill, `on-action` text, `button-md`, padding 12px 24px, `rounded-xl`, optional trailing arrow |
| Secondary (on photos) | Transparent, 1px `line-button` border, `media-ink` text, phone icon; hover border `media-accent` |
| Nav CTA | Primary colors, `button-sm`, padding 8px 16px, `rounded-full` |
| Text link | `body-strong`, `ink`, hover `accent`, trailing "→" |

States as in the shared spec: hover brightens the fill, active `scale(0.98)`, focus a 2px `accent` outline with 2px offset, disabled 40%, minimum height 44px.

### Service card
Full bleed photo, min height 520px, `rounded-3xl`, card shadow. Paper glass caption: fact line (`caption`, `accent`), title (`heading-4`), description (`body-sm`, `glass-muted`), link text. The photo scales to 1.04 on hover.

### Feature card (Diving made easy)
`card` fill, `line-subtle` border, shadow, `rounded-3xl`, padding 32px, 16px gaps. A 48px `band` chip with a 24px Phosphor icon in `accent`, then the title (`heading-6`) and one or two lines of `body` `ink-muted`.

### Price group card
`card` fill, border and shadow, padding 32px. One card per room type. Title (`heading-6`) and the rooms it covers (`body-sm`). Rows for high and value season: season (`body-strong`) with dates and the 14 night and extra night prices on the detail line; the 7 night price (`heading-6`, tabular) with "7 nights" (`caption`, `accent`). An "Included" panel in `band` with `accent` check icons.

### Stat
`stat` number in `ink`, label in `body-sm` `ink-muted`. The four numbers from the client's home page, as they publish them.

### Testimonial card
`card` fill, border and shadow, `rounded-3xl`, padding 32px. Verbatim excerpt in `quote`. Their reviews carry a headline, not a name, so the headline sits in the name slot (sentence case) with "Guest review" below.

### FAQ item
`<details>` on `card` with border and shadow, `rounded-2xl`. Question `title-2`, answer `body` `ink-muted`, rotating plus icon.

### Booking form
Paper glass panel (`glass-form`), `rounded-3xl`, padding 32px. The shared booking form: Arrival and Departure; Guests; Certification (including "Snorkeler or non diver"); Email. Labels in `label` `glass-muted`; inputs `control` fill with `line-strong` border. Errors inline under the field with the border in `action`. Success replaces the form.

### Footer
`footer` reef night, `footer-ink` headings, `footer-muted` links (hover `footer-accent`). Columns: brand line, Dive, Stay and plan, Reservations (toll free, phone, email). Bottom row: copyright and photo credits line; policies and social links.

---

## 8. Page structure: Home

| # | Section | Background | Notes |
|---|---|---|---|
| 1 | Hero | Photo + `scrim-hero` | Departing turtle photo; eyebrow, two line heading, subline, primary CTA, "most returned to" proof line |
| 2 | Services | `page` | The Front Yard, boat diving, rooms over the water |
| 3 | Tagline | `page` | Their own line: "Dive, relax, dine and sleep. / And repeat." Word by word reveal |
| 4 | Why (features) | `band` | "Diving made easy": four reasons from their Diving and FAQ pages |
| 5 | Pricing | `page` | 2027 diver packages, three room types, high and value season |
| 6 | Reviews | `page` | Visible heading, their four stats, three guest reviews |
| 7 | Our story | `band` | Resort aerial; founded 1982, Roatan's south shore |
| 8 | Gallery | `page` | Five photo mosaic from the reef |
| 9 | FAQ | `page` | Seven questions from their FAQ page |
| 10 | Check availability (CTA) | Photo + `scrim-cta` | Reef edge aerial; booking form; toll free number as the quieter option |
| 11 | Footer | `footer` | |

---

## 9. Iconography

Phosphor, Regular weight (Bold for small check marks). 24px in feature chips, 20px in buttons, 16px in lists. Decorative icons are `aria-hidden`.

---

## 10. Imagery

- Only the client's own photos, stored in `public/clients/coco-view/`. Never stock photos of identifiable people. Their site credits Tim Blanton, Steve Harms, Gerry Wilson, Mark Maddox and others; the footer repeats the credit line.
- Hero: the departing turtle (their only file above 1920px), cropped to keep the turtle in frame.
- Most other photos are 1024px wide: right for cards, the gallery and Our story. The CTA background (reef edge aerial) is also 1024px; it sits under a 62% scrim, so the softness doesn't show.
- Room photos on their site are 576px wide and are not reused. The stay card uses the overwater aerial instead.
- The CTA background is decorative (`alt=""`); every other photo has descriptive alt text.
- TODO(asset): ask the client for full resolution originals (aerials, boats, rooms) and a vector logo. If they keep the gold script logo, redraw it as a clean wordmark before it goes on the site.

---

## 11. Motion

Shared motion: sections rise 32px and fade in once (700ms, `cubic-bezier(0.22, 1, 0.36, 1)`), the tagline reveals word by word, service photos scale on hover, the menu icon morphs. Reduced motion: fades only, tagline shown in full.

---

## 12. Copy style

- Sentence case for headings and buttons. No hyphens in copy we write ("over the water", "toll free"). Proper names keep their spelling (CoCo View, Newman's Wall, Prince Albert), and review quotes stay verbatim.
- Prices in US dollars as on the client's site, per person, with the 19% hotel tax noted.
- Depths and temperatures in feet and °F, as the client writes them.
- Primary action: "Check availability". Form submit: "Check availability" as well, so the button does what it says.
- Calm, specific system messages; no exclamation marks in our copy (the client's site uses many; we don't carry them over outside quotes).
- Banned words as in the shared spec ("paradise" included, even though their site uses it).

---

## 13. Theme mapping

Tokens are defined once in `app/globals.css` (`@theme`, with the Talim Point values as defaults) and overridden for this client in `app/themes/coco-view.css` under `:root:has([data-theme="coco-view"])`. The client layout sets `data-theme` from the client slug. Edit this file first, then mirror the change in the theme file.
