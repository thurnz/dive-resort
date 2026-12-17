# 002: Shorten the shared button press to 100ms in, 160ms out

- **Status**: DONE (2026-12-17)
- **Commit**: 4ec0b12 (plus uncommitted work on `feat/v2`; line numbers below match that working tree)
- **Severity**: MEDIUM
- **Category**: Easing & duration, Interruptibility (asymmetric timing)
- **Estimated scope**: 1 file, 1 line (applies to every button in every client demo)

## Problem

Every button and button link in the repo uses one shared base class string. Its press feedback, `active:scale-98`, runs on the same 300ms transition as the hover color change:

```ts
// lib/button-styles.ts:6 (current)
const base =
  "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap transition duration-300 ease-out-expo active:scale-98 disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40";
```

Press feedback should take 100–160ms. At 300ms a quick tap ends before the shrink is visible, so the button feels slightly slow to respond. The press and the release also have the same timing. The press should be quicker than the release.

This affects the primary action on every page: "Plan your dive" in the Passion Dive hero and nav, the "Send inquiry" submit, and the equivalent buttons on the other client demos.

**Settled, do not change:** the 0.98 scale and the hover behaviours come from the design spec ("hover brightens the fill, active `scale(0.98)`", `docs/clients/passion-dive/DESIGN.md` §7 Buttons, and the shared `DESIGN.md`). Only the timing changes.

## Target

```ts
// lib/button-styles.ts:6 (target)
const base =
  "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap transition duration-160 ease-out-expo active:scale-98 active:duration-100 disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40";
```

- `duration-300` → `duration-160`: the release, and the hover color, brightness and border changes, now take 160ms.
- `active:duration-100` (new): while pressed, transitions take 100ms, so the press lands fast.
- Easing stays `ease-out-expo` = `cubic-bezier(0.22, 1, 0.36, 1)`.

160ms for the hover changes is a side effect of sharing one transition. It is still a calm hover and keeps the class string simple. Don't split hover and press into separate transition lists.

## Repo conventions to follow

- Easing token `ease-out-expo` lives in `app/globals.css` (`--ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1)`). Don't add a new curve.
- Tailwind v4 bare number durations are already used (`duration-400` in `components/booking/FormSuccess.tsx`, `duration-500` in `components/sections/EditorialServiceColumn.tsx`). Never use bracket values like `duration-[160ms]`.
- Plan 001 uses the same `duration-160` / `active:duration-100` pair on the service columns. Keep them identical.

## Steps

1. In `lib/button-styles.ts`, line 6, replace `duration-300` with `duration-160`.
2. In the same string, insert `active:duration-100` directly after `active:scale-98`.
3. Run `npx prettier --write lib/button-styles.ts`.

## Boundaries

- Do NOT change the variants object, the scale value or any hover classes.
- Do NOT touch `components/ui/Button.tsx`, `ButtonLink.tsx` or any component.
- Do NOT add dependencies or tokens.
- If line 6 doesn't match the excerpt above, STOP and report.

## Verification

- **Mechanical**: `npm run lint`, `npm run typecheck` and `npm run build` all exit 0.
- **Feel check**:
  - On `/passion-dive`, tap "Plan your dive" quickly several times. The shrink should be visible on every tap, even a fast one.
  - Press and hold: the button settles at 98% almost at once. Release: it returns slightly more slowly.
  - Hover "Plan your dive": the brighter fill still eases in smoothly and doesn't flicker.
  - Check a secondary button (the outlined WhatsApp button on the Talim Point CTA at `/talim-point`): its border color change on hover still looks smooth at 160ms.
  - DevTools > Animations panel at 10% speed: the press transition is 100ms and the release 160ms.
- **Done when**: the base string matches the target exactly and the checks above pass.
