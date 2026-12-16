import Link from "next/link";
import type { Action } from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

type EditorialNavProps = {
  name: string;
  /** Small uppercase line under the name. */
  sub?: string;
  homeHref: string;
  label: string;
  links: Action[];
  primaryAction: Action;
  openMenuLabel: string;
  closeMenuLabel: string;
};

/**
 * Full width transparent bar over the hero with a bottom rule (DESIGN.md §7, Navigation).
 * Wordmark left; links and the button together on the right. It scrolls away with the page.
 * The nav is `isolate`, so the mobile menu's fixed panel sits behind the logo and close button.
 */
export function EditorialNav({
  name,
  sub,
  homeHref,
  label,
  links,
  primaryAction,
  openMenuLabel,
  closeMenuLabel,
}: EditorialNavProps) {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav
        aria-label={label}
        className="relative isolate flex items-center justify-between gap-4 border-b border-line-nav px-6 py-6 md:px-12"
      >
        <Link
          href={homeHref}
          className="flex min-h-11 flex-col justify-center text-ink"
        >
          <span className="wordmark whitespace-nowrap">{name}</span>
          {sub ? (
            <span className="wordmark-sub text-ink-muted">{sub}</span>
          ) : null}
        </Link>

        <div className="flex items-center gap-2 lg:gap-8">
          <NavLinks links={links} className="hidden gap-8 lg:flex" />
          {/*
           * TODO(design): DESIGN.md §7 puts the button beside the menu icon on phones, but wordmark, button and
           * icon need about 410px. Below 640px the button is hidden; the hero's primary button is on the first screen.
           */}
          <ButtonLink
            href={primaryAction.href}
            variant="editorial-nav"
            className="hidden sm:inline-flex"
          >
            {primaryAction.label}
          </ButtonLink>
          <MobileMenu
            links={links}
            openLabel={openMenuLabel}
            closeLabel={closeMenuLabel}
            linkClassName="display-3"
            className="lg:hidden"
          />
        </div>
      </nav>
    </header>
  );
}
