# 001: Give the service columns press feedback, keyboard focus parity and an arrow nudge

- **Status**: DONE (2026-12-17)
- **Commit**: 4ec0b12 (plus uncommitted work on `feat/v2`; line numbers below match that working tree)
- **Severity**: MEDIUM
- **Category**: Physicality & origin (press feedback), Accessibility (focus parity), Missed opportunities (arrow)
- **Estimated scope**: 1 file, about 6 changed lines

## Problem

The three service columns on the Passion Dive home page ("Intro diving", "Fun diving", "SSI certification") are each one big link. Their only motion is on hover, which leaves two groups of users with no motion at all:

1. **Touch users get no press feedback.** Tailwind v4 (installed: 4.3.3) wraps every `hover:` and `group-hover:` variant in `@media (hover: hover)`, so on phones the photo zoom and label color never run. Tapping a 680px tall column does nothing visible until the next page loads.
2. **Keyboard users get only the outline.** Tabbing onto a column shows the global focus outline, but not the photo zoom or the accent label that mouse users see.
3. **The "→" does not move.** Only the label color changes on hover. The arrow is the column's one directional cue, and a small nudge confirms "this goes somewhere".

```tsx
// components/sections/EditorialServiceColumn.tsx:14-35 (current)
<Link
  href={service.href}
  className="group relative isolate flex min-h-170 flex-col justify-end overflow-hidden rounded-media bg-media-fallback p-10 elevation-card"
>
  <Media
    image={service.image}
    sizes="(min-width: 1280px) 400px, 100vw"
    className="absolute inset-0 -z-20 transition-transform duration-500 ease-out-expo group-hover:scale-104 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
  />
  ...
  <div className="mt-6 flex items-center justify-between gap-4 border-t border-line-photo pt-4 label-strong text-media-ink">
    <span>{service.price}</span>
    <span className="transition-colors duration-300 ease-out-expo group-hover:text-media-accent">
      {service.linkLabel} <span aria-hidden="true">→</span>
    </span>
  </div>
</Link>
```

**Settled, do not change:** the photo's scale 1 → 1.04 over 500ms on hover is specified in `docs/clients/passion-dive/DESIGN.md` §11 ("Service columns: photo scale 1 → 1.04 on hover over 500ms"). Keep its value, duration and easing exactly.

## Target

| Element | Trigger | Motion |
|---|---|---|
| Column (`<Link>`) | `:active` | `scale` 1 → 0.98, press in over 100ms and release over 160ms, easing `var(--ease-out-expo)` = `cubic-bezier(0.22, 1, 0.36, 1)` |
| Photo (`<Media>`) | keyboard focus | Same as hover: scale 1.04 over 500ms (existing classes) |
| Label | keyboard focus | Same as hover: `text-media-accent` (existing classes) |
| Arrow "→" | hover and keyboard focus | `translate-x-1` (4px) over 200ms, `ease-out-expo` |
| Reduced motion | | Press scale stays (subtle feedback, matches the shared buttons). Arrow does not move. Photo keeps its current reduced motion handling. |

0.98 is the value the design spec uses for button presses (`active scale(0.98)`, DESIGN.md §7 Buttons), and it is inside the 0.95–0.98 range for press feedback. The 100ms/160ms split keeps the press quick and the release a little softer, as press feedback should be asymmetric.

## Repo conventions to follow

- Easing token: `ease-out-expo` (defined in `app/globals.css` as `--ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1)`). Do not add a new curve.
- Tailwind v4 bare number utilities are used for durations and scales (`duration-500`, `scale-104` in this file; `duration-400` in `components/booking/FormSuccess.tsx`). Never use bracket values like `duration-[160ms]`.
- Exemplar for press feedback: `lib/button-styles.ts:6` uses `active:scale-98`.
- Exemplar for reduced motion classes: this file's `motion-reduce:transition-none motion-reduce:group-hover:scale-100`.

## Steps

1. In `components/sections/EditorialServiceColumn.tsx`, add press feedback to the `<Link>` className. Append these classes to the existing string:
   `transition-transform duration-160 ease-out-expo active:scale-98 active:duration-100`

   Result:
   ```tsx
   className="group relative isolate flex min-h-170 flex-col justify-end overflow-hidden rounded-media bg-media-fallback p-10 elevation-card transition-transform duration-160 ease-out-expo active:scale-98 active:duration-100"
   ```
   (`active:duration-100` applies while pressed, so the press uses 100ms and the release falls back to 160ms.)

2. On the `<Media>` className, add focus parity next to each hover class: `group-focus-visible:scale-104` after `group-hover:scale-104`, and `motion-reduce:group-focus-visible:scale-100` after `motion-reduce:group-hover:scale-100`.

   Result:
   ```tsx
   className="absolute inset-0 -z-20 transition-transform duration-500 ease-out-expo group-hover:scale-104 group-focus-visible:scale-104 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"
   ```

3. On the label `<span>`, add `group-focus-visible:text-media-accent`, and wrap the arrow so it can move:
   ```tsx
   <span className="transition-colors duration-300 ease-out-expo group-hover:text-media-accent group-focus-visible:text-media-accent">
     {service.linkLabel}{" "}
     <span
       aria-hidden="true"
       className="inline-block transition-transform duration-200 ease-out-expo group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:group-hover:translate-x-0 motion-reduce:group-focus-visible:translate-x-0"
     >
       →
     </span>
   </span>
   ```
   `inline-block` is required: transforms do nothing on inline spans. The `{" "}` keeps the space that was there before.

4. Update the JSDoc on line 9 to:
   ```tsx
   /**
    * Whole column links to the sub page. Hover or keyboard focus: the photo scales to 1.04 and the arrow
    * nudges 4px. Press: the column scales to 0.98.
    */
   ```

5. Run `npx prettier --write components/sections/EditorialServiceColumn.tsx` so the class order matches the repo's Prettier Tailwind plugin.

## Boundaries

- Do NOT touch `EditorialServices.tsx`, `Media.tsx`, `lib/button-styles.ts` or any other file.
- Do NOT change the photo's hover scale, its 500ms duration or its easing (settled in DESIGN.md §11).
- Do NOT change markup beyond wrapping the arrow in its own span (step 3).
- Do NOT add dependencies or new CSS tokens.
- If the current code doesn't match the excerpts above (drift since the commit stamp), STOP and report instead of improvising.

## Verification

- **Mechanical**: `npm run lint`, `npm run typecheck` and `npm run build` all exit 0.
- **Feel check** (open `/passion-dive`, scroll to "Three ways into the water"):
  - Mouse: hovering a column zooms the photo (unchanged), turns the label accent, and the arrow slides 4px right. Moving off returns everything smoothly.
  - Mouse: pressing and holding a column shrinks it slightly. It should be barely noticeable, never "bouncy". Releasing returns it a little more slowly than it went in.
  - Keyboard: Tab onto each column. The outline, photo zoom, accent label and arrow nudge all appear together. Tab away and they all reverse.
  - Touch, on a real phone or with DevTools device mode: tapping a column shows the press shrink before the next page loads. No hover zoom sticks after the tap.
  - DevTools > Animations panel at 10% speed: the press runs `scale` only, and the whole card shrinks from its centre, including the photo and text.
  - DevTools > Rendering > emulate `prefers-reduced-motion: reduce`: the arrow no longer moves and the photo doesn't zoom. The label color change and the press shrink remain.
- **Done when**: all four interactions above behave as described and the mechanical checks pass.
