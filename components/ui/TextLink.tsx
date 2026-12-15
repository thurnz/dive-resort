import Link from "next/link";
import { cn } from "@/lib/utils";

type TextLinkProps = {
  href: string;
  label: string;
  size?: "body" | "label";
  className?: string;
};

/** "Meet the team →" style link (DESIGN.md §7, Buttons: Text link). */
export function TextLink({
  href,
  label,
  size = "body",
  className,
}: TextLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center gap-1 text-foam transition-colors duration-300 ease-out-expo hover:text-lagoon",
        size === "body" ? "body-strong" : "label-strong",
        className,
      )}
    >
      {label}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
