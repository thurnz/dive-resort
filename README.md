# Talim Point Dive Resort (demo)

A marketing site demo for a dive resort in Anilao, Batangas. It is built from a design mockup to show a prospect what their site could look like.

> **Sample content.** Every price, stat, name, review, address and contact detail is a placeholder. Replace them with facts from the client before anything goes live. Values that must never ship as they are look like `{{placeholder}}`.

The primary action on every page is **Check availability**, which scrolls to the booking form on Home (`/#book`).

## Stack

- [Next.js](https://nextjs.org) 16 (App Router, React Server Components) with React 19
- TypeScript in strict mode
- Tailwind CSS v4, configured in `app/globals.css` with `@theme`
- Zod for validating the booking form on the client and the server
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

| Route | Status |
|---|---|
| `/` | Home: hero, tagline, services, social proof, about, FAQ, booking CTA, footer |
| `/diving`, `/courses`, `/stay`, `/gallery`, `/about`, `/contact` | Placeholder pages |
| `/privacy`, `/terms` | Placeholder pages |

## Project structure

```
app/                  routes, root layout, globals.css (theme tokens), icons, OG image
  (site)/<route>/     sub pages
  actions.ts          booking form Server Action (demo mode, sends nothing)
components/
  ui/                 primitives: Button, Container, Section, Reveal, ...
  sections/           page sections: Hero, Services, SocialProof, Faq, Cta, Footer, ...
  layout/             Nav, MobileMenu, SkipLink, Logo
  booking/            booking form and its validation
content/
  site.ts             all copy, links, prices and FAQs
  types.ts            types for the content
lib/                  helpers, Zod schemas, metadata builder
docs/design/          the source mockup
```

## Editing content

All copy lives in [`content/site.ts`](content/site.ts) and is typed against [`content/types.ts`](content/types.ts). Components only handle layout, so you can change text, prices, links and FAQs in that one file without touching a component.

Photos are not in the repo yet. Each image slot renders a tinted placeholder that describes the photo it needs (marked `TODO(asset)` in the code). Add real images to `public/images/` and render them with `next/image`.

## Design

- [`DESIGN.md`](DESIGN.md) is the visual spec: colors, type, spacing, radius, motion and copy rules. Every value used in the code comes from it as a theme token.
- [`docs/design/mockup-home.png`](docs/design/mockup-home.png) is the source mockup. When it and `DESIGN.md` disagree, `DESIGN.md` wins.

## Contributing

Read [`AGENTS.md`](AGENTS.md) before you change anything. It covers the architecture, code conventions, accessibility and performance rules, and the definition of done. It applies to people and AI coding agents alike.

## Demo mode

- **Not indexed.** Every page sets `robots: noindex, nofollow`, and there is no sitemap.
- **The booking form sends nothing.** It validates and shows its states, but the Server Action in `app/actions.ts` only reports success. Look for `TODO(integration)` to connect it to a real inbox or booking system.

## Before going live

- [ ] Replace all sample content and `{{placeholders}}` in `content/site.ts` with facts from the client
- [ ] Add real photos for every `TODO(asset)` placeholder
- [ ] Connect the booking form (`TODO(integration)`)
- [ ] Set `SITE_URL` to the production domain
- [ ] Switch indexing on: remove `noindex` and add `sitemap.ts` and `robots.ts`
- [ ] Replace the placeholder Privacy and Terms pages
