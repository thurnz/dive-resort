# DESIGN.md: Tropical Divers Resort (redesign demo)

The visual specification for the Tropical Divers Resort client demo at `/tropical-divers`. `AGENTS.md` covers how to build; this file covers how it looks.
Source: the client's current site, tropicaldiversbonaire.com (content, logo and photos, read on 2026-12-15). There is no canvas mockup; this file is the design.

Tropical Divers shares every component with the other client demos. What changes is the theme (this file, mapped in `app/themes/tropical-divers.css`), the content (`content/clients/tropical-divers.ts`) and which home sections are used, in what order.

If something you need is not defined here, use the nearest existing token and leave a `TODO(design):` comment. Do not invent new values.

---

## 1. Direction

**Mood:** royal blue and sunshine. A small, family run dive resort on Bonaire: mango yellow walls, a bright blue pool among the palms, a team in royal blue shirts and a dog at reception. Friendly and organised, the people who sort out your whole trip.

**Principles**
- **Built on their own brand.** The royal blue of their script logo becomes the text and the main button; the sunshine yellow of their buildings becomes the warm wash behind alternating sections.
- **Their logo stays.** The script "Tropical Divers Resort" logo is high resolution and recognisable, so it sits in the nav as it is, cut out of its white background.
- **Sell the whole trip.** Shore diving, rooms, a pickup truck and the airport transfer in one booking is what sets them apart. The home page shows the package and its example prices, not just the rooms.
- **Turquoise for detail.** A deep lagoon turquoise marks eyebrows, prices, icons and focus, so the blue button stays the strongest thing on screen.
- **Real photos everywhere.** Their professional shoot covers rooms, pool, team and reef at 1600px and up. No placeholders on Home.
- **Flat backgrounds.** No background gradients. The only gradient is on the hero heading text.

---

## 2. Color

Light theme. Token names are the shared semantic names every theme fills in (`app/globals.css`); palette names are in brackets.

### Core palette

| Token | Hex | Palette | Use |
|---|---|---|---|
| `page` | `#FFFDF8` | coral sand | Page background |
| `band` | `#FFF3D1` | sunshine wash | Alternating section bands (Book direct, Our team), price "Included" panels, feature icon chips |
| `card` | `#FFFFFF` | white | Cards, FAQ items, testimonials, price groups |
| `media-fallback` | `#16236E` | deep royal | Behind hero and CTA photos while they load |
| `footer` | `#0C1450` | night dive | Footer |
| `ink` | `#101A5E` | royal navy | Primary text, headings, nav links |
| `ink-muted` | `#4A5478` | slate | Body copy, captions, card descriptions |
| `accent` | `#00708A` | lagoon | Eyebrows, prices and notes, link hover, focus ring, icons |
| `action` | `#1F32C4` | royal blue | Primary action only (buttons, nav CTA), error borders. Their logo blue, a touch lighter |
| `on-action` | `#FFFFFF` | white | Text on royal blue |
| `highlight` | `#FFD45C` | sunshine | Guarantee line on the CTA photo |

### On photos, glass and controls

| Token | Value | Use |
|---|---|---|
| `media-ink` | `#FFFFFF` | Headings on photos (CTA), secondary button text |
| `media-muted` | `#EEF1FF` (foam) | Sublines and proof text on photos |
| `media-accent` | `#FFD45C` (sunshine) | Hero eyebrow, secondary button hover border |
| `glass-ink` | `#101A5E` | Text on sand glass (quote bar) |
| `glass-muted` | `#3E4772` | Descriptions and form labels on glass |
| `control` | `#FFFFFF` | Input and select fill |
| `control-ink` | `#101A5E` | Input text |
| `control-placeholder` | `#687090` | Placeholder text |
| `footer-ink` | `#FFFDF8` | Footer brand and column headings |
| `footer-muted` | `#BCC4EA` | Footer links and text |
| `footer-accent` | `#FFD45C` | Footer link hover |
| `footer-line` | `rgb(255 255 255 / 0.12)` | Footer divider |

### Overlays, glass and lines

| Token | Value | Use |
|---|---|---|
| `scrim-hero` | `rgb(12 20 80 / 0.64)` | Flat royal navy layer over the hero photo. 64% keeps the subline above 5:1 where it crosses the white shell and pool edge |
| `scrim-cta` | `rgb(12 20 80 / 0.7)` | Flat layer over the CTA pool aerial |
| `glass-nav` | `rgb(255 253 248 / 0.88)` | Plate behind the script logo in the nav, with background blur. Opaque enough for the logo to read over any photo |
| `glass-card` | `rgb(255 253 248 / 0.93)` | Team collage badge ("Rated 4.8"), set as `glass-badge` |
| `glass-form` | `rgb(255 253 248 / 0.97)` | Quote bar on the CTA photo, set as `glass-bar` |
| `scrim-card` | `rgb(12 20 80 / 0.64)` | Layer over service column photos (same as `scrim-hero`) |
| `line-subtle` | `rgb(16 26 94 / 0.08)` | Card borders, price row dividers |
| `line` | `rgb(16 26 94 / 0.12)` | Dividers, hairlines in the stats and FAQ lists, the nav rule on sub pages and the quote bar border |
| `line-glass` | `rgb(16 26 94 / 0.1)` | Glass panel borders |
| `line-strong` | `rgb(16 26 94 / 0.24)` | Input borders |
| `line-button` | `rgb(255 255 255 / 0.6)` | Secondary button border on photos |
| `heading-from` → `heading-to` | `#FFFFFF` → `#FFE7A3` | Hero heading text gradient, white into sunshine |
| `footer-line` on photos | `rgb(255 255 255 / 0.12)` | Nav rule over the hero and the price rule inside service columns (`line-nav-media`, `line-photo`) |

### Image placeholders
Only for slots without a client photo (none on Home today): `placeholder-1` `#E3E8FA`, `placeholder-2` `#D8DFF7`, `placeholder-3` `#CDD6F3`, label `#3B4A8C`.

### Rules
- Royal blue fill is only for the primary action. Text uses `ink`, never `action`.
- Text contrast checked: `ink` on `page` 15.5:1, on `band` 14.3:1, on `card` 15.8:1; `ink-muted` 7.3:1 / 6.7:1 / 7.4:1; `accent` 5.6:1 / 5.2:1 / 5.7:1; `on-action` on `action` 9.1:1; `control-placeholder` on `control` 4.9:1; `glass-muted` on glass 8.8:1; `footer-muted` on `footer` 9.9:1; `footer-accent` on `footer` 12.0:1.
- `highlight` is for photos and the footer only; it fails contrast on sand.

---

## 3. Typography

**Fonts**, self hosted through `next/font`:
- **Bricolage Grotesque** SemiBold 600 for display: `heading-1`, `heading-2`, `heading-4` and `stat`. A friendly grotesque with lively curves that sits well next to their hand drawn script logo without imitating it.
- **Figtree** Regular 400, Medium 500 and SemiBold 600 for everything else. Round, open and easy to read at small sizes.

No italics, nothing heavier than 600. The script lettering lives only in the logo image; never set text in a script face.

### Text styles
Shared with every theme (`app/globals.css`), same names, sizes and line heights as the Talim Point spec. Theme variables set for this client: `--font-display` (Bricolage Grotesque) and `--display-tracking` (`-0.025em`, a little tighter than the default because Bricolage sets wide at large sizes).

| Style | Size / line height | Font, weight | Use |
|---|---|---|---|
| `heading-1` | 60/60 (36/40 on phones) | Bricolage 600 | Hero, tagline, CTA heading, page titles |
| `heading-2` | 48/48 (30/36 on phones) | Bricolage 600 | Section headings |
| `heading-4` | 30/36 | Bricolage 600 | Service column titles, the featured review, stat values, badge value, mobile menu links |
| `heading-6` | 20/28 | Figtree 600 | Feature titles, price group titles, prices, form title |
| `stat` | 60/60 (48 on phones) | Bricolage 600 | Not used on Home: the stats list sets values in `heading-4` |
| `title-2` | 18/28 | Figtree 600 | FAQ questions |
| `quote` | 18/28 | Figtree 500 | Not used on Home: the two smaller reviews use `body-lg` |
| `body-lg` | 18/28 | Figtree 400 | Hero and CTA sublines |
| `body` | 16/24 | Figtree 400 | Body copy |
| `body-strong` | 16/24 | Figtree 600 | Price row labels |
| `body-sm` | 14/20 | Figtree 400 | Descriptions, footnotes, footer |
| `label` / `label-strong` | 14/20 | Figtree 500 / 600 | Nav links, form labels, "Included" |
| `eyebrow` | 12/16, 0.16em, uppercase | Figtree 600 | Eyebrows |
| `caption` | 12/16 | Figtree 500 | Price notes, review sources |

### Hero headline treatment
White to `#FFE7A3` left to right on the text, over the scrimmed photo. Max width 680px for heading and subline, with the break where the thought breaks ("Dive, drive and stay / on Bonaire.").

### Rules
- Prices use tabular figures so columns line up.
- Headings balance, body copy is pretty wrapped; no single word on a last line.

---

## 4. Spacing and layout

Same scale and layout as the shared system: only 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96px. Home follows the shared editorial layout (`docs/design/mockup-home.png`): container 1344px including 48px side padding (24px on phones). Sub pages keep the 1280px container. Sections 96px top and bottom (64px on phones).

### Grids
- Services: 3 columns from 1280px wide with 24px gaps, stacked below that with 32px gaps.
- Reviews: the featured review across two thirds and the stats list beside it from 1024px, then the two smaller reviews in two columns; stacked on phones.
- Book direct (features): 4 columns desktop, 2 tablet, 1 phone.
- Packages and offers: 3 columns desktop, 1 below; cards stretch to equal height with the "Included" panel pinned to the bottom.
- Gallery: 4 column mosaic on desktop, the lead photo spans 2 columns and 2 rows; 2 columns on phones with the lead photo full width and square.

---

## 5. Radius

| Element | Radius |
|---|---|
| Cards, feature cards, price groups, testimonials, form panel, team photo | `rounded-3xl` (24px) |
| Service caption panel (8px inset), FAQ items, gallery photos, "Included" panel, feature icon chip | `rounded-2xl` (16px) |
| Buttons | `rounded-xl` (12px) |
| Inputs | `rounded-lg` (8px) |
| Nav CTA, team collage badge | `rounded-full` |

---

## 6. Elevation and borders

- Cards get a 1px `line-subtle` border plus a soft royal navy shadow: `0 1px 2px rgb(16 26 94 / 0.05), 0 12px 32px rgb(16 26 94 / 0.08)` (`elevation-card` utility, set through `--elevation-card`).
- Glass panels: 1px `line-glass` border and a background blur.
- Never a border on one side of a card. Price rows use full width dividers inside the card, which are not card borders.

---

## 7. Components

All components are shared; this section lists what Tropical Divers uses and how the theme dresses them.

### Navigation
The shared editorial nav: a full width transparent bar over the hero, padding 24px 48px, with a bottom rule. Over the hero photo it uses the on-photo colors (`media-ink`, white rule); on sub pages `ink` and `line`. Their script logo, 44px tall (about 117px wide), as the home link, on a small plate (`glass-nav`, `line-glass` border, blur, `rounded-xl`, padding 4px 12px) so its blue and red read over the photo; it already spells the name, so no wordmark text sits beside it and its alt text names the link. Six links in `label` (hover `accent`, or `media-accent` over the photo) and the royal blue "Request a quote" pill on the right. Below 640px the pill hides (the hero's button is on the first screen); below 1024px the links move into the full height menu panel, `page` at 95% with blur and `heading-4` links.

### Buttons
| Variant | Style |
|---|---|
| Primary | `action` fill, `on-action` text, `button-md`, padding 12px 24px, `rounded-xl`, optional trailing arrow |
| Secondary (on photos) | Transparent, 1px `line-button` border, `media-ink` text, WhatsApp icon; hover border `media-accent` |
| Nav CTA | Primary colors, `button-sm`, padding 8px 16px, `rounded-full` |
| Text link | `body-strong`, `ink`, hover `accent`, trailing "→" |

States as in the shared spec: hover brightens the fill, active `scale(0.98)`, focus a 2px `accent` outline with 2px offset, disabled 40%, minimum height 44px.

### Service column
The shared service column. "Your whole dive trip, in one place": a hairline above, heading left and intro right, then three columns.
- Each column is one link to its sub page: min height 680px, `rounded-3xl`, card shadow, full bleed photo under `scrim-card`, padding 40px, content at the bottom.
- Content: title (`heading-4`, `media-ink`), description (`body`, `media-muted`), then a `line-photo` rule with the fact line or price on the left and the link text with "→" on the right, both `label-strong` `media-ink`.
- Hover or keyboard focus: the photo scales to 1.04; the `scrim-card` layer lifts off the top of the photo while the bottom 45%, behind the text, stays as dark as at rest; the link text turns `media-accent` and its "→" nudges 4px right. Press: the column scales to 0.98. Timings as in the shared spec §11.

### Feature card (Book direct)
`card` fill, `line-subtle` border, shadow, `rounded-3xl`, padding 32px, 16px gaps. A 48px `band` chip with a 24px Phosphor icon in `accent` (airplane landing, receipt, basket, calendar check), then the title (`heading-6`) and one or two lines of `body` `ink-muted`.

### Price group card
`card` fill, border and shadow, padding 32px. One card for the always bookable Dive, Drive & Stay package, one per dated offer. Title (`heading-6`); the second line says who it's for or, for offers, the booking deadline and travel dates, so a dated card is easy to spot and remove. Rows: room type (`body-strong`) with divers, nights and diving days on the detail line; the price (`heading-6`, tabular) with "from, for two" (`caption`, `accent`). An "Included" panel in `band` with `accent` check icons.

### Reviews and stats ("What our guests say")
The shared proof section. The heading is not shown; it names the section for screen readers.
- Featured review: Donna F.'s Tripadvisor review, the only one with a published name. An `accent` quote mark, the verbatim excerpt in `heading-4` `ink`, then "Donna F." in `body-strong` with "Tripadvisor" in `label` `ink-muted`. No guest photo.
- Stats list beside it: four hairline rows, label in `label` `ink-muted` and value in `heading-4` `ink`. Tripadvisor rating, rooms, Bonaire's shore dive sites and the minute to Calabas Reef, all from the client's site.
- Two smaller reviews below, each with a hairline above: excerpt in `body-lg` `ink`. Reviews on their home page carry a headline, not a name, so the headline sits in the name slot (sentence case) with "Guest review" beside it.

### Our team (collage)
Heading (`heading-2`), three paragraphs in `body` `ink-muted` and the "Meet the team" link on the left. On the right, the shared collage: the team photo with Roger top right, the pool aerial bottom left with an 8px `band` border, and a round badge on the team photo's left edge: "Rated" in `accent` over "4.8" in `heading-4` `ink`, on `glass-badge` with an `accent` ring. The badge holds their Tripadvisor rating because the client publishes no founding year.

### FAQ
Heading (`heading-2`) on the left with a help line under it: "Still have a question? Contact us or WhatsApp us on +599 717 5111." The phone number never wraps. Questions on the right as a hairline list of `<details>`, the first one open: question `title-2` `ink`, answer `body` `ink-muted`, a plus in `accent` that turns into a minus. Answers open and close as in the shared spec §11.

### Quote bar
On the CTA photo, centered under the heading and subline: the shared one row booking bar on sand glass (`glass-bar`, `line` border, blur, `rounded-lg`). Fields: Arrival and Departure; Divers; Certification (including "Not certified yet", since beginners can book and learn on site); Email; then the royal blue "Request a quote" button. Field labels in `field-label` `ink-muted`, values in `body` `ink`; date pickers use the light color scheme. On tablets the fields wrap into two columns and on phones they stack. Errors list under the bar, with the field label turning `accent`. Success replaces the bar with one calm sentence. Under the bar: "Free airport pickup when you book directly with us · Or WhatsApp +599 717 5111".

### Footer
The shared editorial footer: "Tropical Divers Resort" as a wordmark in `heading-2` (smaller than the other clients' `heading-1`, because the long name would squeeze the columns) with the brand line under it; on phones the wordmark wraps. `footer` night dive, `footer-ink` headings, `footer-muted` links (hover `footer-accent`). Columns: brand line, Dive and stay, Plan your trip, Visit us (address, phone and WhatsApp, email). Bottom row: copyright; policies and social links (Facebook, Instagram, Tripadvisor).

---

## 8. Page structure: Home

| # | Section | Background | Notes |
|---|---|---|---|
| 1 | Hero | Photo + `scrim-hero` | Fins and mask on the pool edge; two line heading, subline, primary CTA, Tripadvisor rating with a star. No eyebrow in the editorial hero |
| 2 | Tagline | `page` | Their own promise: "Book your flight. / We'll take care of the rest." Word by word reveal |
| 3 | Services | `page` | Shore diving, apartments and hotel rooms, Dive, Drive & Stay, as tall service columns |
| 4 | Book direct (features) | `band` | Four direct booking benefits from their home and offers pages. Not in the mockup; kept from the client's content |
| 5 | Packages and offers | `page` | Dive, Drive & Stay example price, plus the two dated offers. Not in the mockup; kept because the home page sells the whole trip (§1) |
| 6 | Reviews | `page` | Featured review (Donna F.), four stats, two smaller reviews |
| 7 | Our team (collage) | `band` | Team photo with Roger and the pool aerial; Gerd, Sylvia, Prisca and Roger; "Rated 4.8" badge |
| 8 | Gallery | `page` | Turtle, tube sponges, pool loungers, Kralendijk, hotel room. Not in the mockup; kept from the client's content |
| 9 | FAQ | `page` | Eight questions from their FAQ and package pages |
| 10 | Request a quote (CTA) | Photo + `scrim-cta` | Pool aerial; quote bar; WhatsApp as the quieter option |
| 11 | Footer | `footer` | Editorial footer with the wordmark |

---

## 9. Iconography

Phosphor, Regular weight (Bold for small check marks). 24px in feature chips, 20px in buttons, 16px in lists. Decorative icons are `aria-hidden`.

---

## 10. Imagery

- Only the client's own photos, stored in `public/clients/tropical-divers/`: their professional resort shoot ("True media") and their own diving photos. Their site also uses stock images (Unsplash, Shutterstock) and photos credited to the Reef Renewal Foundation and other photographers; none of those are reused.
- Hero: fins and a mask on the pool edge with the garden behind (1920px), so the first screen says "dive resort in a tropical garden". The subject sits right; the text sits left over the pool.
- Logo: their 1920px script logo, trimmed and cut out of its white background (`logo.png`, 449×168). The generated favicon and Open Graph image use the waves mark on `footer`, because the wide script doesn't fit a square.
- The pool aerial appears twice: as the CTA background, where it is decorative (`alt=""`) and softened slightly under a 70% scrim, and as the small detail photo in the team collage, with its alt text. Every other photo has descriptive alt text.
- TODO(asset): ask the client for a vector logo (and a square mark for favicons), and confirm they own the rights to every photo reused here.

---

## 11. Motion

Shared motion: sections rise 32px and fade in once (700ms, `cubic-bezier(0.22, 1, 0.36, 1)`), the tagline reveals word by word, service columns zoom and brighten on hover or keyboard focus and scale to 0.98 when pressed, FAQ answers open and close, the menu links fade up 30ms apart (400ms total), the menu icon morphs. Reduced motion: fades only, tagline shown in full.

---

## 12. Copy style

- Sentence case for headings and buttons. No hyphens in copy we write ("family run", "pickup truck", "full coverage"). Proper names keep their spelling (Dive, Drive & Stay, Calabas Reef, STINAPA, Kralendijk), and review quotes stay verbatim.
- Prices in US dollars, Bonaire's currency, as on the client's site. Package prices are "from" prices for two divers; say so next to every one.
- Temperatures in °C with °F, as the client writes them.
- Dated offers always show their booking deadline and travel dates.
- Primary action: "Request a quote". Form submit: "Request a quote" as well, so the button does what it says.
- Calm, specific system messages; no exclamation marks in our copy (the client's site uses many; we don't carry them over outside quotes).
- Banned words as in the shared spec ("paradise" included, even though their site uses "Diver's Paradise").

---

## 13. Theme mapping

Tokens are defined once in `app/globals.css` (`@theme`, with the Talim Point values as defaults) and overridden for this client in `app/themes/tropical-divers.css` under `:root:has([data-theme="tropical-divers"])`. The client layout sets `data-theme` from the client slug. Edit this file first, then mirror the change in the theme file.
