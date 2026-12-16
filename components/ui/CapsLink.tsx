import Link from "next/link";
import { cn } from "@/lib/utils";

type CapsLinkProps = {
  href: string;
  label: string;
  className?: string;
};

/** Standalone uppercase link with a sand underline 4px below (DESIGN.md §7, Caps link). 44px tall hit area. */
export function CapsLink({ href, label, className }: CapsLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center link-caps text-ink",
        className,
      )}
    >
      <span className="border-b border-accent pb-1 transition-colors duration-300 ease-out-expo group-hover:text-accent">
        {label}
      </span>
    </Link>
  );
}
