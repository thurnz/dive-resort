"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Action } from "@/content/types";
import { cn } from "@/lib/utils";

type NavLinksProps = {
  links: Action[];
  className?: string;
};

export function NavLinks({ links, className }: NavLinksProps) {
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
                "inline-flex min-h-11 items-center label text-foam transition-colors duration-300 ease-out-expo",
                !current && "hover:text-lagoon",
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
