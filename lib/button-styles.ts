import { cn } from "./utils";

export type ButtonVariant =
  "primary" | "secondary" | "nav" | "editorial" | "editorial-nav";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap transition duration-300 ease-out-expo active:scale-98 disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40";

const variants: Record<ButtonVariant, string> = {
  primary:
    "button-md rounded-xl bg-action px-6 py-3 text-on-action hover:brightness-110",
  secondary:
    "button-md rounded-xl border border-line-button px-6 py-3 text-media-ink hover:border-media-accent",
  nav: "button-sm rounded-full bg-action px-4 py-2 text-on-action hover:brightness-110",
  /* Editorial layout (Talim Point, DESIGN.md §7): square-ish 4px corners, roomier padding. */
  editorial:
    "button-md rounded bg-action px-8 py-4 text-on-action hover:brightness-110",
  "editorial-nav":
    "button-sm rounded bg-action px-6 py-3 text-on-action hover:brightness-110",
};

/** Button classes from DESIGN.md §7 "Buttons", shared by <Button> and <ButtonLink>. */
export function buttonClasses(variant: ButtonVariant, className?: string) {
  return cn(base, variants[variant], className);
}
