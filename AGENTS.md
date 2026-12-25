# AGENTS.md

Instructions for AI coding agents (and humans) working in this repository.
This file covers **how to build**. Visual decisions (colors, typography, spacing, radius, motion, imagery) live in **`DESIGN.md`**.

> **Reusing this file:** edit only the *Project context* block below. Everything after it is project agnostic.

---

## 0. Project context (edit per project)

```yaml
project_name: Dive center demos
project_type: prospect demo                    # marketing site | prospect demo | web app
mode: multi-site                               # see §4 "Multi-site mode"
indexing: noindex                              # noindex for demos, index for live sites
index_page: /                                  # internal list of client demos
clients:
  - slug: talim-point                          # /talim-point
    status: mockup to code                     # mockup to code | active | maintenance
    design_spec: ./DESIGN.md
    design_source: ./docs/design/              # mockup exported from the Claude design canvas
    primary_action: Check availability         # the one action every page drives toward
    content_status: sample                     # sample | client supplied
    pages: [diving, courses, stay, gallery, about, contact, privacy, terms]  # placeholders
  - slug: passion-dive                         # /passion-dive
    status: mockup to code
    design_spec: ./docs/clients/passion-dive/DESIGN.md
    design_source: https://www.passiondivecenter.com/   # redesign of their live site
    primary_action: Plan your dive
    content_status: client supplied            # from their public site, 2026-12-15
    pages: [about, services-pricing, fun-diving, group-diving, island-hopping, contact, booking-policy, privacy]  # placeholders
  - slug: pirate-divers                        # /pirate-divers
    status: mockup to code
    design_spec: ./docs/clients/pirate-divers/DESIGN.md
    design_source: http://www.piratediversgrandcayman.com/   # redesign of their live site (last updated 2014)
    primary_action: Book your dive
    content_status: client supplied            # from their public site, 2026-12-15
    pages: [diving, training, first-aid, island-trips, boats, charters, about, contact, privacy]  # placeholders
  - slug: coco-view                            # /coco-view
    status: mockup to code
    design_spec: ./docs/clients/coco-view/DESIGN.md
    design_source: https://www.cocoviewresort.com/   # redesign of their live site
    primary_action: Check availability
    content_status: client supplied            # from their public site, 2026-12-15
    pages: [diving, front-yard, rooms, rates, explore, getting-here, faq, about, contact, terms, privacy]  # placeholders
  - slug: tropical-divers                      # /tropical-divers
    status: mockup to code
    design_spec: ./docs/clients/tropical-divers/DESIGN.md
    design_source: https://www.tropicaldiversbonaire.com/   # redesign of their live site
    primary_action: Request a quote
    content_status: client supplied            # from their public site, 2026-12-15
    pages: [diving, stay, offers, rates, activities, faq, about, contact, terms, privacy]  # placeholders
  - slug: wall-to-wall                         # /wall-to-wall
    status: mockup to code
    design_spec: ./docs/clients/wall-to-wall/DESIGN.md
    design_source: https://www.walltowalldiving.com/   # redesign of their live site
    primary_action: Reserve your dive
    content_status: client supplied            # from their public site, 2026-12-15
    pages: [diving, courses, charters, rental, boats, rates, dive-sites, crew, contact, terms, privacy]  # placeholders
  - slug: malapascua                           # /malapascua
    status: mockup to code                     # home page only so far
    design_spec: ./docs/clients/malapascua/DESIGN.md
    design_source: https://www.malapascua.net/   # redesign of their live site
    primary_action: Book your stay
    content_status: client supplied            # from their public site, 2026-12-25
    pages: [diving, dive-rates, go-pro, rooms, restaurant-bar, getting-here, attractions, about, contact, privacy]  # placeholders
  - slug: cebu-seaview                         # /cebu-seaview
    status: mockup to code                     # home page only so far
    design_spec: ./docs/clients/cebu-seaview/DESIGN.md
    design_source: https://cebu-seaview.com/   # redesign of their live site
    primary_action: Make a reservation
    content_status: client supplied            # from their public site, 2026-12-25
    pages: [rooms, diving, courses, dining, rates, leisure, about, contact, booking-policy, privacy]  # placeholders
notes: >
  Talim Point prices, stats, names and reviews are sample content. Passion Dive,
  Pirate Divers, CoCo View, Tropical Divers, Wall to Wall, Malapascua Exotic and Cebu Seaview facts come from the clients' public sites;
  have them confirm before go live. Tropical Divers' two seasonal offers expire 2026-12-31. Pirate Divers' photos are 440px wide, so large slots are placeholders.
  Each client's visuals follow its own design_spec; themes live in app/themes/.
```

---

## 1. Order of authority

When instructions conflict, follow the higher one:

1. The user's explicit request in the current task
2. `DESIGN.md` for anything visual
3. This file for anything technical or structural
4. Existing patterns in the codebase
5. Framework and library defaults

If `DESIGN.md` is missing a value you need, **do not invent one**. Use the nearest existing token and leave a `TODO(design):` comment, or ask.

---

## 2. Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js, **App Router** (`app/`), current stable version |
| Language | TypeScript, `strict: true` |
| UI | React Server Components by default |
| Styling | Tailwind CSS (v4, CSS first config via `@theme` in `app/globals.css`) |
| Fonts | `next/font` (self hosted, no external font `<link>` tags) |
| Images | `next/image` |
| Icons | As specified in `DESIGN.md` (inline SVG components or the named icon package) |
| Forms | Server Actions plus a schema validator (Zod) for client and server validation |
| Linting | ESLint (Next.js config) and Prettier with `prettier-plugin-tailwindcss` |
| Package manager | npm (commit `package-lock.json`; never add a `yarn.lock` or `pnpm-lock.yaml`) |

Check `package.json` for the actual installed versions before you use version specific APIs.

**Do not add a dependency** without saying why and checking that the platform or an existing package doesn't already cover it. Never add a UI kit, CSS-in-JS library or a second icon set.

---

## 3. Commands

```bash
npm install          # install (npm ci in CI)
npm run dev          # local dev server
npm run build        # production build (must pass)
npm run lint         # ESLint (must pass)
npm run typecheck    # tsc --noEmit (must pass)
npm run format       # Prettier
```

If a script is missing from `package.json`, add it instead of working around it.

---

## 4. Project structure

```
app/
  layout.tsx              # root layout: fonts, metadata defaults, <html lang>
  page.tsx                # Home
  (site)/<route>/page.tsx # sub pages
  not-found.tsx           # branded 404
  globals.css             # Tailwind import + @theme tokens from DESIGN.md
components/
  ui/                     # primitives: Button, Badge, Card, Input, Container, Section
  sections/               # page sections: Hero, Services, SocialProof, About, Faq, Cta, Footer
  layout/                 # Nav, MobileMenu, SkipLink
content/
  site.ts                 # typed content for this site (copy, links, prices, FAQs)
lib/
  utils.ts                # cn() and small helpers
  schemas.ts              # Zod schemas (forms, content)
public/
  images/                 # optimized images, organized by section
```

### Multi-site mode (optional)

When one repo holds several client demos, keep components shared and move content per client:

```
app/[client]/page.tsx     # renders the client's config; generateStaticParams lists clients
content/clients/<slug>.ts # one typed config per client
public/clients/<slug>/    # that client's assets only
```

A client config must satisfy the shared `SiteContent` type. Unknown slugs call `notFound()`.

---

## 5. Architecture rules

- **Content is data, components are layout.** Copy, prices, links and FAQs live in `content/`, typed. Components receive them as props. No hardcoded marketing copy inside components.
- **Sections are self contained.** Each section component takes its content as props, owns its own spacing, and can be reordered or removed without breaking the page.
- **Server first.** Add `"use client"` only to the smallest component that needs state, effects or browser APIs (menu toggle, scroll reveal, form). Never on a page or a whole section unless it can't be avoided.
- **One primary action per page.** The CTA in the Project context block is the main button wherever it appears. Secondary actions are visually quieter.
- **Every link goes somewhere.** Use `next/link` for internal routes. Placeholder pages must exist and render a heading plus a way back home. No `href="#"`.
- **Anchor sections** with stable `id`s (`#book`, `#faq`) so the nav and CTAs can scroll to them.

---

## 6. TypeScript

- `strict` on. No `any`; use `unknown` and narrow it.
- Type every content file against an exported type (`SiteContent`, `Service`, `Testimonial`, `FaqItem`, …) in `content/types.ts`.
- Props get a named `type` (`type HeroProps = { … }`), not inline object types.
- Prefer union string literals over enums.
- No non-null assertions (`!`) to silence errors; handle the case.

---

## 7. Styling with Tailwind

- **Tokens come from `DESIGN.md`.** Map every color, font, radius, spacing step and shadow into `@theme` in `globals.css`, then use the generated utilities (`bg-surface`, `text-muted`, `rounded-card`).
- **No arbitrary values** (`text-[19px]`, `mt-[13px]`, `bg-[#0A1F2B]`). If a value is missing from the theme, add it to the theme from `DESIGN.md`, or flag it.
- **No inline `style` attributes** except for truly dynamic values (for example a CSS variable set from props).
- **Named text styles** from `DESIGN.md` become reusable classes (`@utility heading-1 { … }`) and are applied by name, not rebuilt from size and weight each time.
- Use `cn()` (clsx + tailwind-merge) for conditional classes. Let Prettier sort class names.
- Mobile first: base styles target phones; add `md:` / `lg:` for larger screens.
- Use the shared `Container` and `Section` primitives for max width and vertical rhythm instead of repeating padding classes.

---

## 8. Components

- One component per file, PascalCase filename matching the export.
- Named exports only (except `page.tsx`, `layout.tsx` and the other route files Next.js requires).
- Keep components small. If a file passes about 150 lines, split it.
- Interactive elements ship with every state: hover, active, focus visible, disabled, and loading or error where relevant (states are styled per `DESIGN.md`).
- Use real elements: `<button>` for actions, `<a>`/`<Link>` for navigation, `<label>` for every input.

---

## 9. Images and media

- Always `next/image` with `alt`, `sizes` and explicit dimensions or `fill`.
- Only the hero image gets `priority`.
- Decorative images use `alt=""`.
- Hero video: muted, `playsInline`, `loop`, a poster image, and no autoplay when the user prefers reduced motion or saves data.
- When a real photo is missing, use a neutral placeholder block (as defined in `DESIGN.md`) with a `TODO(asset):` comment. Never use random stock photos of identifiable people.

---

## 10. Content and copy

- **Never invent facts for a real business.** Prices, ratings, review counts, testimonials, certifications, addresses and phone numbers must come from the client. Until then, use clearly marked placeholders like `{{price}}` or a `content_status: sample` flag.
- Copy tone and rules (casing, punctuation, banned words) follow `DESIGN.md`.
- Keep copy in `content/`, never scattered across components, so a non-developer can update it in one place.

---

## 11. Accessibility (must pass)

- One `<h1>` per page; headings descend in order.
- Semantic landmarks: `<header>`, `<nav aria-label>`, `<main id="main">`, `<footer>`.
- A "Skip to content" link as the first focusable element.
- Visible focus ring on every interactive element.
- Text contrast at least 4.5:1 (3:1 for 24px and larger).
- Touch targets at least 44 by 44 px.
- Icon-only buttons have an `aria-label`; decorative SVGs have `aria-hidden="true"`.
- Mark the current page in the nav with `aria-current="page"`.
- Respect `prefers-reduced-motion`: replace movement with a simple fade or nothing.
- FAQ uses `<details>`/`<summary>` or an accessible disclosure pattern.

---

## 12. Performance

- Fonts via `next/font` with `display: swap`, only the weights `DESIGN.md` uses.
- No layout shift: reserve space for images, embeds and fonts.
- Animate `transform` and `opacity`. Content that opens and closes in place (accordions, disclosures) may also animate its height and the gap above it, clipped while it moves; `DESIGN.md` lists where. Never animate width, margin, padding or position (`top`, `left`) anywhere else. Trigger scroll effects with `IntersectionObserver`, never an unthrottled scroll listener.
- Keep client JavaScript small; check `npm run build` output for unexpectedly large routes.
- Target Lighthouse 90+ on Performance, Accessibility, Best Practices and SEO (mobile).

---

## 13. SEO and metadata

- Root `metadata` in `app/layout.tsx`; per page `metadata` or `generateMetadata`.
- Every page has a unique `title`, `description`, Open Graph image and canonical URL.
- `indexing: noindex` in the Project context block means: set `robots: { index: false, follow: false }`, and don't generate a sitemap.
- Live sites get `sitemap.ts`, `robots.ts`, and FAQ structured data (JSON-LD) where it fits.
- Favicon and app icons in `app/` (`icon.png`, `apple-icon.png`).

---

## 14. Forms

- Validate on the client for fast feedback and again on the server with the same Zod schema.
- Inline, specific error messages next to the field. Never `alert()`.
- Disable the submit button and show a loading state while submitting; show a calm, specific confirmation afterward.
- Never expose secrets or API keys in client code; use environment variables read on the server. Document required variables in `.env.example`.
- In demo mode, forms may submit to a no-op action, but they must still validate and show states.

---

## 15. How to work

1. **Read first:** this file, `DESIGN.md`, the mockup in `docs/design/`, and the files you will touch.
2. **Plan briefly** when a change touches more than one section or adds a dependency.
3. **Build section by section**, in page order. Don't rewrite the whole page to change one part.
4. **Keep diffs small and focused.** No drive-by refactors or reformatting of unrelated files.
5. **Never edit `DESIGN.md`** unless asked. If the design needs a new token, propose it.
6. **Ask before** adding dependencies, changing the folder structure, deleting files or changing public URLs.
7. **Verify** with `npm run lint`, `npm run typecheck` and `npm run build` before calling a task done, and check the page at 390px, 768px and 1440px widths.

---

## 16. Definition of done

- [ ] Lint, typecheck and build all pass
- [ ] Matches `DESIGN.md`: only theme tokens, no arbitrary values
- [ ] Content lives in `content/` and is typed
- [ ] No horizontal scroll at 390px; primary action visible on the first phone screen
- [ ] All links resolve; current page marked in the nav
- [ ] Keyboard navigable with a visible focus; skip link works
- [ ] Images have alt text and correct `sizes`
- [ ] Reduced motion respected
- [ ] Metadata set; indexing matches the Project context block
- [ ] Sample or placeholder content is clearly marked
