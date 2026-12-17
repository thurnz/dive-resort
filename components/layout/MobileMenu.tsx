"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Action } from "@/content/types";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  links: Action[];
  openLabel: string;
  closeLabel: string;
  /** Text style of the panel links. */
  linkClassName?: string;
  /** Color classes for the menu button; defaults to ink with an accent hover. */
  buttonClassName?: string;
  className?: string;
};

const PANEL_ID = "mobile-menu";

/** Menu button plus the full height panel. Must render inside the nav (see Nav.tsx and EditorialNav.tsx). */
export function MobileMenu({
  links,
  openLabel,
  closeLabel,
  linkClassName = "heading-4",
  buttonClassName = "text-ink hover:text-accent",
  className,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "relative inline-flex size-11 items-center justify-center rounded-full transition-colors duration-300 ease-out-expo",
          buttonClassName,
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ease-out-expo",
            open ? "rotate-45" : "-translate-y-1",
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ease-out-expo",
            open ? "-rotate-45" : "translate-y-1",
          )}
        />
      </button>

      <div
        id={PANEL_ID}
        inert={!open}
        className={cn(
          "fixed inset-0 -z-20 flex h-dvh flex-col justify-center bg-page/95 px-6 backdrop-blur-xl transition-opacity duration-300 ease-out-expo",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <ul className="flex flex-col gap-2">
          {links.map((link, index) => {
            const current = pathname === link.href;
            return (
              <li
                key={link.href}
                // Stagger is index based, so the delay is a truly dynamic value.
                // 6 links: 5 × 30ms stagger + 250ms rise ends at 400ms, as in DESIGN.md §7.
                style={{ transitionDelay: open ? `${index * 30}ms` : "0ms" }}
                className={cn(
                  "transition duration-250 ease-out-expo motion-reduce:translate-y-0",
                  open
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0",
                )}
              >
                <Link
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "inline-flex min-h-11 items-center text-ink transition-colors duration-300 ease-out-expo",
                    linkClassName,
                    !current && "hover:text-accent",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
