# Dive center demos

Website demos for dive centers and resorts. Every client runs on the same components with its own content and theme, at its own path:

| Client | Path | Content | Primary action |
|---|---|---|---|
| Talim Point Dive Resort, Anilao | `/talim-point` | Sample, from a design mockup | Check availability |
| Passion Dive, Mactan, Cebu | `/passion-dive` | From the client's public site | Plan your dive |
| Pirate Divers, Grand Cayman | `/pirate-divers` | From the client's public site | Book your dive |
| CoCo View Resort, Roatan, Honduras | `/coco-view` | From the client's public site | Check availability |
| Tropical Divers Resort, Bonaire | `/tropical-divers` | From the client's public site | Request a quote |
| Wall to Wall Diving, Grand Cayman | `/wall-to-wall` | From the client's public site | Reserve your dive |
| Malapascua Exotic, Malapascua, Cebu | `/malapascua` | From the client's public site | Book your stay |
| Cebu Seaview, Moalboal, Cebu | `/cebu-seaview` | From the client's public site | Make a reservation |

`/` lists the demos. Everything is `noindex`.

> **Check the content before anything goes live.** Talim Point's prices, stats, names, reviews and contact details are placeholders; values that must never ship as they are look like `{{placeholder}}`. Passion Dive's facts were taken from passiondivecenter.com on 2026-12-15 and need the client's confirmation. Pirate Divers' facts come from piratediversgrandcayman.com (read 2026-12-15, last updated 2014); confirm they still apply, and replace the `TODO(asset)` placeholders with high resolution photos. CoCo View's facts come from cocoviewresort.com (read 2026-12-15); a few disagree across their own pages, listed at the top of its content file. Tropical Divers' facts come from tropicaldiversbonaire.com (read 2026-12-15); its two seasonal offers can only be booked until 2026-12-31, and the facts that disagree across their pages are listed at the top of its content file. Wall to Wall's facts come from walltowalldiving.com (read 2026-12-15); its Rates page and Reservation form disagree on prices (listed at the top of its content file), and it has no reviews until the client supplies current ones. Malapascua Exotic's facts come from malapascua.net (read 2026-12-25); the founding year and some fees disagree across their pages (listed at the top of its content file), and room rates and reviews are still missing. Cebu Seaview's facts come from cebu-seaview.com (read 2026-12-25); its rates are valid until 2027-09-30, and open points are listed at the top of its content file.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router, React Server Components) with React 19
- TypeScript in strict mode
- Tailwind CSS v4, configured in `app/globals.css` with `@theme`
- Zod for validating the forms on the client and the server
- Phosphor icons
- ESLint and Prettier (with `prettier-plugin-tailwindcss`)

## Getting started

You need Node.js 20.9 or later and npm.

```bash
npm install
cp .env.example .env.local   # optional, see Environment variables
npm run dev
```

Then open <http://localhost:3000>.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the local dev server |
| `npm run build` | Builds for production |
| `npm run start` | Serves the production build |
| `npm run lint` | Runs ESLint |
| `npm run typecheck` | Runs `tsc --noEmit` |
| `npm run format` | Formats every file with Prettier |

Lint, typecheck and build must all pass before a change is done.

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `SITE_URL` | No | Public base URL, used for canonical and Open Graph links. Defaults to `http://localhost:3000`. |

See `.env.example`.

## Pages

Each client gets a home page at `/<slug>` and placeholder sub pages at `/<slug>/<page>`. The sub pages are listed in the client's config.

| Route | What it is |
|---|---|
| `/` | Internal list of demos |
| `/talim-point` | Hero, tagline, services, social proof, about, FAQ, booking CTA |
| `/talim-point/diving`, `courses`, `stay`, `gallery`, `about`, `contact`, `privacy`, `terms` | Placeholder pages |
| `/passion-dive` | Hero, services, tagline, why us, pricing, reviews, story, gallery, FAQ, inquiry CTA |
| `/passion-dive/about`, `services-pricing`, `fun-diving`, `group-diving`, `island-hopping`, `contact`, `booking-policy`, `privacy` | Placeholder pages |
| `/pirate-divers` | Hero, services, tagline, why us, stats, boats, gallery, FAQ, booking CTA |
| `/pirate-divers/diving`, `training`, `first-aid`, `island-trips`, `boats`, `charters`, `about`, `contact`, `privacy` | Placeholder pages |
| `/coco-view` | Hero, services, tagline, why us, pricing, reviews, story, gallery, FAQ, booking CTA |
| `/coco-view/diving`, `front-yard`, `rooms`, `rates`, `explore`, `getting-here`, `faq`, `about`, `contact`, `terms`, `privacy` | Placeholder pages |
| `/tropical-divers` | Hero, services, tagline, book direct, packages and offers, reviews, team, gallery, FAQ, quote CTA |
| `/tropical-divers/diving`, `stay`, `offers`, `rates`, `activities`, `faq`, `about`, `contact`, `terms`, `privacy` | Placeholder pages |
| `/wall-to-wall` | Hero, services, tagline, why us, rates, stats, story, gallery, FAQ, booking CTA |
| `/wall-to-wall/diving`, `courses`, `charters`, `rental`, `boats`, `rates`, `dive-sites`, `crew`, `contact`, `terms`, `privacy` | Placeholder pages |
| `/malapascua` | Hero, tagline, services, why us, rates, stats, story, gallery, FAQ, booking CTA |
| `/malapascua/diving`, `dive-rates`, `go-pro`, `rooms`, `restaurant-bar`, `getting-here`, `attractions`, `about`, `contact`, `privacy` | Placeholder pages |
| `/cebu-seaview` | Hero, tagline, services, why us, rates, reviews, about, gallery, FAQ, booking CTA |
| `/cebu-seaview/rooms`, `diving`, `courses`, `dining`, `rates`, `leisure`, `about`, `contact`, `booking-policy`, `privacy` | Placeholder pages |

## Project structure

```
app/
  layout.tsx              document shell, fonts, noindex
  page.tsx                demo index
  not-found.tsx           404 for URLs outside any client
  [client]/               one client: layout (nav, footer, theme), home, sub pages, branded 404, icons, OG image
  themes/<slug>.css       theme overrides for a client (Talim Point uses the defaults)
  globals.css             Tailwind import, semantic color tokens, text styles
  actions.ts              form Server Actions (demo mode, send nothing)
components/
  ui/                     primitives: Button, Container, Section, Media, Reveal, ...
  sections/               page sections: Hero, Services, Features, Pricing, Gallery, Faq, Cta, Footer, ...
  layout/                 Nav, MobileMenu, SkipLink, Logo
  booking/                booking and inquiry forms, shared validation hook
content/
  clients/<slug>.ts       one typed config per client: copy, links, prices, home section order
  clients/index.ts        client registry
  types.ts                SiteContent and the section types
lib/                      helpers, Zod schemas, fonts, metadata builder
public/clients/<slug>/    that client's photos and logo
docs/clients/<slug>/      that client's DESIGN.md (Talim Point's is DESIGN.md at the root)
```

## Editing content

Each client's copy lives in its config, for example [`content/clients/passion-dive.ts`](content/clients/passion-dive.ts), typed against [`content/types.ts`](content/types.ts). Components only handle layout, so you can change text, prices, links, FAQs and the order of the home page sections in that one file.

An image slot is either a client photo (`kind: "photo"`, served from `public/clients/<slug>/`) or a tinted placeholder that describes the photo it needs (`kind: "placeholder"`, marked `TODO(asset)`).

## Adding a client

1. Write `docs/clients/<slug>/DESIGN.md`.
2. Add `app/themes/<slug>.css` that overrides the semantic tokens under `:root:has([data-theme="<slug>"])`, and import it in `app/globals.css`. Add the font to `lib/fonts.ts` if it needs a new one.
3. Add `content/clients/<slug>.ts` (a `SiteContent`) and register it in `content/clients/index.ts`.
4. Put the photos and logo in `public/clients/<slug>/`.

The routes, sub pages, icons and Open Graph image follow from the config.

## Design

- [`DESIGN.md`](DESIGN.md) is Talim Point's visual spec; [`docs/design/mockup-home.png`](docs/design/mockup-home.png) is its source mockup. When they disagree, `DESIGN.md` wins.
- [`docs/clients/passion-dive/DESIGN.md`](docs/clients/passion-dive/DESIGN.md) is Passion Dive's visual spec.
- [`docs/clients/pirate-divers/DESIGN.md`](docs/clients/pirate-divers/DESIGN.md) is Pirate Divers' visual spec.
- [`docs/clients/coco-view/DESIGN.md`](docs/clients/coco-view/DESIGN.md) is CoCo View's visual spec.
- [`docs/clients/tropical-divers/DESIGN.md`](docs/clients/tropical-divers/DESIGN.md) is Tropical Divers' visual spec.
- [`docs/clients/wall-to-wall/DESIGN.md`](docs/clients/wall-to-wall/DESIGN.md) is Wall to Wall's visual spec.
- [`docs/clients/malapascua/DESIGN.md`](docs/clients/malapascua/DESIGN.md) is Malapascua Exotic's visual spec.
- [`docs/clients/cebu-seaview/DESIGN.md`](docs/clients/cebu-seaview/DESIGN.md) is Cebu Seaview's visual spec.
- Components use semantic color tokens (`page`, `ink`, `accent`, `action`, …). Each DESIGN.md maps its palette to them; the values live in `app/globals.css` (defaults, Talim Point) and `app/themes/`.

## Contributing

Read [`AGENTS.md`](AGENTS.md) before you change anything. It covers the architecture, code conventions, accessibility and performance rules, and the definition of done. It applies to people and AI coding agents alike.

## Demo mode

- **Not indexed.** Every page sets `robots: noindex, nofollow`, and there is no sitemap.
- **The forms send nothing.** They validate and show their states, but the Server Actions in `app/actions.ts` only report success. Look for `TODO(integration)` to connect them to a real inbox or booking system.
- **First request for an unknown URL returns 200.** It shows the right 404 page with `noindex`; repeat requests return 404. This is how Next.js streams with Cache Components on.

## Before going live

For each client:

- [ ] Replace sample content and `{{placeholders}}` (Talim Point), or have the client confirm every fact (Passion Dive)
- [ ] Add real photos for every `TODO(asset)` placeholder
- [ ] Connect the form (`TODO(integration)`)
- [ ] Set `SITE_URL` to the production domain
- [ ] Switch indexing on: remove `noindex` and add `sitemap.ts` and `robots.ts`
- [ ] Replace the placeholder pages, including privacy, terms and the booking policy
