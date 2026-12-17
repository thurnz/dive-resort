# Animation plans

Written by the `improve-animations` skill. Each plan is self-contained: hand one file to any agent.

| # | Plan | Severity | Status |
|---|---|---|---|
| 001 | [Service columns: press feedback, keyboard focus parity, arrow nudge](001-service-column-press-and-focus.md) | MEDIUM | DONE |
| 002 | [Shared button press: 100ms in, 160ms out](002-button-press-timing.md) | MEDIUM | DONE |
| 003 | [Mobile menu: fit the link entrance inside 400ms](003-mobile-menu-400ms.md) | MEDIUM | DONE |
| 004 | [Service columns: brighten the photo on hover, keeping the text readable](004-service-column-hover-brighten.md) | LOW | DONE |

## Execution order

1. **002** first. It's a one-line change to `lib/button-styles.ts` that sets the press timing (`duration-160`, `active:duration-100`).
2. **001** next. It reuses the same press timing on the service columns, so it's easier to judge with the buttons already at the new timing.
3. **003** any time. It only touches `components/layout/MobileMenu.tsx`.
4. **004** after 001. Both edit `components/sections/EditorialServiceColumn.tsx`, but different elements (001 the link, photo and label; 004 only the dark overlay), so either order works. Running them one after the other avoids edit conflicts.

Apart from 001 and 004 sharing a file, the plans touch different files and don't depend on each other's code.

## Decisions

- **2026-12-17, mobile menu:** the 400ms total wins over the 60ms stagger in `DESIGN.md` §7. Plan 003 uses a 30ms stagger. `DESIGN.md` §7 and §11 updated to match the same day.
