# 004: Brighten the service column photos on hover, keeping the text readable

- **Status**: DONE (2026-12-17)
- **Commit**: 4ec0b12 (plus uncommitted work on `feat/v2`; line numbers below match that working tree)
- **Severity**: LOW (requested enhancement)
- **Category**: Missed opportunities, Accessibility (text contrast)
- **Estimated scope**: 1 file, about 10 changed lines

## Problem

The project owner asked for the service column backgrounds to brighten on hover. Today each column ("Intro diving", "Fun diving", "SSI certification" on the Passion Dive home page) has a photo with one flat dark overlay over the whole card. On hover only the photo zooms.

```tsx
// components/sections/EditorialServiceColumn.tsx:23-26 (current)
<div
  aria-hidden="true"
  className="absolute inset-0 -z-10 bg-scrim-card"
/>
```

`bg-scrim-card` is a token. In the Passion Dive theme it is `rgb(11 37 69 / 0.6)` (`app/themes/passion-dive.css:104`); the default theme uses `rgb(4 18 26 / 0.4)` (`app/globals.css:74`).

**Contrast risk:** the title, description, price and link label are white or near white text at the bottom of the card, readable only because of this overlay. Making the whole overlay lighter would brighten the area behind the text too, and over the bright turquoise water in these photos the description (`text-media-muted`) could fall below the required 4.5:1 contrast. So the text area must stay exactly as dark as it is now.

## Target

On hover or keyboard focus, crossfade from the current flat overlay to a gradient overlay in the same color:

| Card area | At rest (unchanged) | Hover / focus |
|---|---|---|
| Bottom 45% (title, description, price row) | `scrim-card` at full strength | `scrim-card` at full strength (unchanged) |
| 45% → 80% from the bottom | `scrim-card` at full strength | fades from full strength to clear |
| Top 20% | `scrim-card` at full strength | clear photo |

- Two stacked layers, both `scrim-card`:
  - **Flat layer** (existing): opacity 1 at rest, 0 on hover or focus.
  - **Gradient layer** (new): opacity 0 at rest, 1 on hover or focus. Classes: `bg-linear-to-t from-scrim-card from-45% to-transparent to-80%`.
- Timing for both: `transition-opacity duration-500 ease-out-expo`, where `ease-out-expo` = `cubic-bezier(0.22, 1, 0.36, 1)`. This deliberately matches the photo's existing 500ms hover zoom (fixed in `docs/clients/passion-dive/DESIGN.md` §11), so the zoom and the brighten feel like one movement.
- Only `opacity` animates, which is cheap. Do NOT animate `filter: brightness()` on the photo: on a full card image it repaints every frame and would brighten the area behind the text too.
- Reduced motion: keep the crossfade. It's a light change with no movement, which reduced motion allows.
- Touch: Tailwind v4 only applies `group-hover` on devices that can hover, so phones keep the resting look. That's intended.

Because both layers are the same color, the resting look is identical to today. Halfway through the crossfade the bottom area is briefly slightly lighter (about 51% instead of 60% in the Passion Dive theme) for a fraction of a second. That is acceptable.

## Repo conventions to follow

- Colors come from theme tokens only. `scrim-card` exists in both themes; don't add a token or a raw color.
- Gradient utilities in Tailwind v4: `bg-linear-to-t`, `from-<token>`, `from-<n>%`, `to-transparent`, `to-<n>%`. Standard utilities, not bracket values.
- Exemplar for hover and focus parity, and for the 500ms `ease-out-expo` timing: the `<Media>` className in the same file (`group-hover:scale-104`, `duration-500 ease-out-expo`). If plan 001 has already run, it also has `group-focus-visible:scale-104`.
- `aria-hidden="true"` on purely decorative layers, as the existing overlay does.

## Steps

1. In `components/sections/EditorialServiceColumn.tsx`, replace the overlay `<div>` (lines 23-26, shown above) with two layers:
   ```tsx
   {/* Flat overlay at rest; on hover or focus it crossfades to the gradient below, brightening the top of the photo. */}
   <div
     aria-hidden="true"
     className="absolute inset-0 -z-10 bg-scrim-card transition-opacity duration-500 ease-out-expo group-hover:opacity-0 group-focus-visible:opacity-0"
   />
   <div
     aria-hidden="true"
     className="absolute inset-0 -z-10 bg-linear-to-t from-scrim-card from-45% to-transparent to-80% opacity-0 transition-opacity duration-500 ease-out-expo group-hover:opacity-100 group-focus-visible:opacity-100"
   />
   ```
   Both stay at `-z-10`, between the photo (`-z-20`) and the text.
2. Update the component's JSDoc (above `export function EditorialServiceColumn`) by adding the sentence: "On hover or focus the overlay lifts off the top of the photo; the text area stays as dark as at rest."
3. Run `npx prettier --write components/sections/EditorialServiceColumn.tsx`.

## Boundaries

- Do NOT change the `scrim-card` token values in `app/globals.css` or `app/themes/*.css`.
- Do NOT touch the `<Media>` photo classes, the text or the `<Link>` classes (plan 001 owns those).
- Do NOT use `filter` or `backdrop-filter` for this.
- Do NOT edit any `DESIGN.md`. The owner will add the hover brighten to the spec separately.
- Do NOT add dependencies.
- If the overlay `<div>` doesn't match the excerpt above, STOP and report.

## Verification

- **Mechanical**: `npm run lint`, `npm run typecheck` and `npm run build` all exit 0.
- **Look check** (`/passion-dive`, "Three ways into the water", and `/talim-point`, whose theme uses the lighter default overlay):
  - At rest the columns look exactly as before.
  - On hover the top of each photo clears smoothly, at the same time as the zoom. The title, description and price row look no lighter than at rest.
  - Check at 1280px and 1440px wide, where the columns are narrowest and the description wraps the most. The whole text block, including the title's first line, must sit in the bottom 45%, which stays fully dark. If a title starts above that line in any column, STOP and report the measured height instead of changing the percentages.
  - Move the mouse in and out quickly. The crossfade reverses smoothly from wherever it is and never jumps.
  - Keyboard: Tab onto a column and the same brighten appears.
  - DevTools > Animations at 10% speed: only `opacity` animates on the two overlay layers.
- **Contrast check**: with a column hovered, use the DevTools color picker contrast readout, or a contrast checker on a screenshot, for the description text over the brightest part of the photo behind it. It must be at least 4.5:1, which is the same as at rest because that area doesn't change.
- **Done when**: the rest state is unchanged, hover brightens only above the text, and the checks above pass.
