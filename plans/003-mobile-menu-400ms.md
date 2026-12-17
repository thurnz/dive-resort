# 003: Fit the mobile menu's link entrance inside 400ms

- **Status**: DONE (2026-12-17)
- **Commit**: 4ec0b12 (plus uncommitted work on `feat/v2`; line numbers below match that working tree)
- **Severity**: MEDIUM
- **Category**: Easing & duration, Cohesion & tokens (stagger)
- **Estimated scope**: 1 file, 3 changed lines (the menu is shared by every client demo)

## Problem

On phones, opening the menu fades in a full height panel and then brings in the nav links one by one, each rising 24px and fading in. Each link starts 60ms after the previous one and takes 300ms. Every client has six links, so the last one starts at 300ms and finishes at **600ms**.

The design spec says the links fade up "with a 60ms stagger (under 400ms total)" (`DESIGN.md` §7 Nav, repeated in each client's spec). Both can't hold with six links. **Decision (2026-12-17, project owner): keep the 400ms total; the stagger gets shorter.**

```tsx
// components/layout/MobileMenu.tsx:89-100 (current)
{links.map((link, index) => {
  const current = pathname === link.href;
  return (
    <li
      key={link.href}
      // Stagger is index based, so the delay is a truly dynamic value.
      // TODO(design): 6 links × 60ms stagger plus a 300ms fade runs past the 400ms total in DESIGN.md §7.
      style={{ transitionDelay: open ? `${index * 60}ms` : "0ms" }}
      className={cn(
        "transition duration-300 ease-out-expo motion-reduce:translate-y-0",
        open
          ? "translate-y-0 opacity-100"
```

## Target

| | Current | Target |
|---|---|---|
| Delay between links | 60ms | **30ms** |
| Each link's rise and fade | 300ms | **250ms** |
| Last of 6 links finishes at | 600ms | 5 × 30 + 250 = **400ms** |
| Easing | `ease-out-expo` = `cubic-bezier(0.22, 1, 0.36, 1)` | unchanged |
| Rise distance | 24px (`translate-y-6`) | unchanged |
| Closing | every link at 0ms delay | unchanged |
| Panel fade | 300ms, starts at once | unchanged (it finishes inside the 400ms) |
| Reduced motion | links fade without rising | unchanged |

30ms is the low end of the 30–80ms range for a stagger, so the cascade is still visible but quick. Leave the per-link delay uniform: with six short items, varying it adds nothing.

## Repo conventions to follow

- Easing token `ease-out-expo` (`app/globals.css`). Don't add a curve.
- Tailwind v4 bare number durations are already used (`duration-400` in `components/booking/FormSuccess.tsx`). Never use bracket values like `duration-[250ms]`.
- The inline `style` for `transitionDelay` is allowed by `AGENTS.md` §7 (truly dynamic, index based). Keep it inline.

## Steps

1. In `components/layout/MobileMenu.tsx`, change the stagger in the inline style from `index * 60` to `index * 30`:
   ```tsx
   style={{ transitionDelay: open ? `${index * 30}ms` : "0ms" }}
   ```
2. In the same `<li>` className, change `duration-300` to `duration-250`:
   ```tsx
   "transition duration-250 ease-out-expo motion-reduce:translate-y-0",
   ```
3. Replace the two comment lines above the `style` prop with:
   ```tsx
   // Stagger is index based, so the delay is a truly dynamic value.
   // 6 links: 5 × 30ms stagger + 250ms rise ends at 400ms, the total in DESIGN.md §7 (the spec's "60ms" is outdated).
   ```
4. Run `npx prettier --write components/layout/MobileMenu.tsx`.

## Boundaries

- Only the `<li>` timing in `MobileMenu.tsx` changes. Do NOT touch the panel `<div>` (its `duration-300` fade stays), the menu button or its icon morph.
- Do NOT edit `DESIGN.md` or any client `DESIGN.md`. The owner will update the spec's "60ms" separately.
- Do NOT change markup, the rise distance or the reduced motion classes.
- Do NOT add dependencies.
- If the code doesn't match the excerpt above, STOP and report.

## Verification

- **Mechanical**: `npm run lint`, `npm run typecheck` and `npm run build` all exit 0.
- **Feel check** (DevTools device mode at 390px, on `/passion-dive` and one other client such as `/talim-point`):
  - Open the menu. The links still visibly arrive top to bottom, but the whole menu feels ready almost at once. Nothing should feel like it's waiting for the last link.
  - Open and close rapidly several times. The links reverse smoothly from wherever they are (they're CSS transitions) and never jump back to the start.
  - DevTools > Animations panel at 10% speed: the first link starts at 0ms and the sixth at 150ms, and each lasts 250ms, so the last finishes at 400ms.
  - DevTools > Rendering > emulate `prefers-reduced-motion: reduce`: the links fade in without rising.
- **Done when**: the last link settles at 400ms on open and the checks above pass.
