import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/** Named text styles from DESIGN.md, registered so tailwind-merge treats them as font-size classes. */
const textStyles = [
  "heading-1",
  "heading-2",
  "heading-4",
  "heading-6",
  "stat",
  "title-2",
  "quote",
  "body-lg",
  "body",
  "body-strong",
  "body-sm",
  "label",
  "label-strong",
  "eyebrow",
  "caption",
  "button-md",
  "button-sm",
  "display-xl",
  "display-1",
  "display-2",
  "display-3",
  "display-4",
  "wordmark",
  "title",
  "link-caps",
  "overline-label",
  "field-label",
  "wordmark-sub",
];

const twMerge = extendTailwindMerge({
  extend: { classGroups: { "font-size": textStyles } },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
