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
| `glass-ink` | `#101A5E` | Text on sand glass (service card caption, quote form) |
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
| `glass-nav` | `rgb(255 253 248 / 0.88)` | Nav pill, with background blur. Opaque enough for the script logo to read over any photo |
| `glass-card` | `rgb(255 253 248 / 0.93)` | Service card caption panel |
| `glass-form` | `rgb(255 253 248 / 0.97)` | Quote form panel |
| `line-subtle` | `rgb(16 26 94 / 0.08)` | Card borders, price row dividers |
| `line` | `rgb(16 26 94 / 0.12)` | Dividers |
| `line-glass` | `rgb(16 26 94 / 0.1)` | Glass panel borders |
| `line-strong` | `rgb(16 26 94 / 0.24)` | Input borders |
| `line-button` | `rgb(255 255 255 / 0.6)` | Secondary button border on photos |
| `heading-from` → `heading-to` | `#FFFFFF` → `#FFE7A3` | Hero heading text gradient, white into sunshine |

### Image placeholders
Only for slots without a client photo (none on Home today): `placeholder-1` `#E3E8FA`, `placeholder-2` `#D8DFF7`, `placeholder-3` `#CDD6F3`, label `#3B4A8C`. Testimonial avatars use `placeholder-2`.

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
| `heading-4` | 30/36 | Bricolage 600 | Service card titles, mobile menu links |
| `heading-6` | 20/28 | Figtree 600 | Feature titles, price group titles, prices, form title |
| `stat` | 60/60 (48 on phones) | Bricolage 600 | Stat numbers |
| `title-2` | 18/28 | Figtree 600 | FAQ questions |
| `quote` | 18/28 | Figtree 500 | Review quotes |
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

Same scale and layout as the shared system: only 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96px. Container 1280px including 64px side padding (24px on phones). Sections 96px top and bottom (64px on phones).

### Grids
- Services: 3 columns desktop, 2 tablet, 1 phone; 24px gap (16px phone).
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
| Nav pill, nav CTA, avatars | `rounded-full` |

---

## 6. Elevation and borders

- Cards get a 1px `line-subtle` border plus a soft royal navy shadow: `0 1px 2px rgb(16 26 94 / 0.05), 0 12px 32px rgb(16 26 94 / 0.08)` (`elevation-card` utility, set through `--elevation-card`).
- Glass panels: 1px `line-glass` border and a background blur.
- Never a border on one side of a card. Price rows use full width dividers inside the card, which are not card borders.

---

## 7. Components

All components are shared; this section lists what Tropical Divers uses and how the theme dresses them.

### Navigation
Sand glass pill (`glass-nav`, `line-glass` border, blur) floating 24px from the top. Their script logo, 44px tall (about 117px wide), as the home link; it already spells the name, so no wordmark text sits beside it and its alt text names the link. Six links in `label` `ink` (hover `accent`), then the royal blue "Request a quote" pill. Phones: logo, CTA and menu button; the full height menu panel is `page` at 95% with blur and `heading-4` links.

### Buttons
| Variant | Style |
|---|---|
| Primary | `action` fill, `on-action` text, `button-md`, padding 12px 24px, `rounded-xl`, optional trailing arrow |
| Secondary (on photos) | Transparent, 1px `line-button` border, `media-ink` text, WhatsApp icon; hover border `media-accent` |
| Nav CTA | Primary colors, `button-sm`, padding 8px 16px, `rounded-full` |
| Text link | `body-strong`, `ink`, hover `accent`, trailing "→" |

States as in the shared spec: hover brightens the fill, active `scale(0.98)`, focus a 2px `accent` outline with 2px offset, disabled 40%, minimum height 44px.

### Service card
Full bleed photo, min height 520px, `rounded-3xl`, card shadow. Sand glass caption: fact line (`caption`, `accent`), title (`heading-4`), description (`body-sm`, `glass-muted`), link text. The photo scales to 1.04 on hover.

### Feature card (Book direct)
`card` fill, `line-subtle` border, shadow, `rounded-3xl`, padding 32px, 16px gaps. A 48px `band` chip with a 24px Phosphor icon in `accent` (airplane landing, receipt, basket, calendar check), then the title (`heading-6`) and one or two lines of `body` `ink-muted`.

### Price group card
`card` fill, border and shadow, padding 32px. One card for the always bookable Dive, Drive & Stay package, one per dated offer. Title (`heading-6`); the second line says who it's for or, for offers, the booking deadline and travel dates, so a dated card is easy to spot and remove. Rows: room type (`body-strong`) with divers, nights and diving days on the detail line; the price (`heading-6`, tabular) with "from, for two" (`caption`, `accent`). An "Included" panel in `band` with `accent` check icons.

### Stat
`stat` number in `ink`, label in `body-sm` `ink-muted`. Tripadvisor rating, rooms, Bonaire's shore dive sites and the minute to Calabas Reef, all from the client's site.

### Testimonial card
`card` fill, border and shadow, `rounded-3xl`, padding 32px. Verbatim excerpt in `quote`. Reviews on their home page carry a headline, not a name, so the headline sits in the name slot (sentence case) with "Guest review" below. The named Tripadvisor review shows the reviewer's name as published ("Donna F.").

### FAQ item
`<details>` on `card` with border and shadow, `rounded-2xl`. Question `title-2`, answer `body` `ink-muted`, rotating plus icon.

### Quote form
Sand glass panel (`glass-form`), `rounded-3xl`, padding 32px. The shared booking form, titled "Request a quote": Arrival and Departure; Divers; Certification (including "Not certified yet", since beginners can book and learn on site); Email. Labels in `label` `glass-muted`; inputs `control` fill with `line-strong` border. Errors inline under the field with the border in `action`. Success replaces the form.

### Footer
`footer` night dive, `footer-ink` headings, `footer-muted` links (hover `footer-accent`). Columns: brand line, Dive and stay, Plan your trip, Visit us (address, phone and WhatsApp, email). Bottom row: copyright; policies and social links (Facebook, Instagram, Tripadvisor).

---

## 8. Page structure: Home

| # | Section | Background | Notes |
|---|---|---|---|
| 1 | Hero | Photo + `scrim-hero` | Fins and mask on the pool edge; eyebrow, two line heading, subline, primary CTA, Tripadvisor rating with stars |
| 2 | Services | `page` | Shore diving, apartments and hotel rooms, Dive, Drive & Stay |
| 3 | Tagline | `page` | Their own promise: "Book your flight. / We'll take care of the rest." Word by word reveal |
| 4 | Book direct (features) | `band` | Four direct booking benefits from their home and offers pages |
| 5 | Packages and offers | `page` | Dive, Drive & Stay example price, plus the two dated offers |
| 6 | Reviews | `page` | Visible heading, four stats, three guest reviews |
| 7 | Our team | `band` | Team photo with Roger; Gerd, Sylvia, Prisca and Roger |
| 8 | Gallery | `page` | Turtle, tube sponges, pool loungers, Kralendijk, hotel room |
| 9 | FAQ | `page` | Eight questions from their FAQ and package pages |
| 10 | Request a quote (CTA) | Photo + `scrim-cta` | Pool aerial; quote form; WhatsApp as the quieter option |
| 11 | Footer | `footer` | |

---

## 9. Iconography

Phosphor, Regular weight (Bold for small check marks). 24px in feature chips, 20px in buttons, 16px in lists. Decorative icons are `aria-hidden`.

---

## 10. Imagery

- Only the client's own photos, stored in `public/clients/tropical-divers/`: their professional resort shoot ("True media") and their own diving photos. Their site also uses stock images (Unsplash, Shutterstock) and photos credited to the Reef Renewal Foundation and other photographers; none of those are reused.
- Hero: fins and a mask on the pool edge with the garden behind (1920px), so the first screen says "dive resort in a tropical garden". The subject sits right; the text sits left over the pool.
- Logo: their 1920px script logo, trimmed and cut out of its white background (`logo.png`, 449×168). The generated favicon and Open Graph image use the waves mark on `footer`, because the wide script doesn't fit a square.
- The CTA background (pool aerial) is decorative (`alt=""`) and softened slightly, as it sits under a 70% scrim. Every other photo has descriptive alt text.
- TODO(asset): ask the client for a vector logo (and a square mark for favicons), and confirm they own the rights to every photo reused here.

---

## 11. Motion

Shared motion: sections rise 32px and fade in once (700ms, `cubic-bezier(0.22, 1, 0.36, 1)`), the tagline reveals word by word, service photos scale on hover, the menu icon morphs. Reduced motion: fades only, tagline shown in full.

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
