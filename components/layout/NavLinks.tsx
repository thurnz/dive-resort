"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Action } from "@/content/types";
import { cn } from "@/lib/utils";

type NavLinksProps = {
  links: Action[];
  className?: string;
  /** Color classes for the links; defaults to ink with an accent hover. */
  linkClassName?: string;
};

export function NavLinks({
  links,
  className,
  linkClassName = "text-ink hover:text-accent",
}: NavLinksProps) {
  const pathname = usePathname();

  return (
    <ul className={cn("items-center gap-6", className)}>
      {links.map((link) => {
        const current = pathname === link.href;
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center label transition-colors duration-300 ease-out-expo",
                linkClassName,
                current && "hover:text-current",
              )}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
