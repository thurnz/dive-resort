import Link from "next/link";
import type { Action, SiteContent } from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

type EditorialNavProps = {
  name: string;
  /** Small uppercase line under the name, shown with the text wordmark. */
  sub?: string;
  /** Client logo: shown with the name instead of the text wordmark. */
  logo?: SiteContent["logo"];
  homeHref: string;
  label: string;
  links: Action[];
  primaryAction: Action;
  openMenuLabel: string;
  closeMenuLabel: string;
};

const navColor =
  "text-nav-ink hover:text-nav-accent focus-visible:outline-nav-accent";

/**
 * Full width transparent bar over the hero with a bottom rule; its content sits in the editorial container (Talim DESIGN.md §7, Navigation).
 * Logo left; links and the button together on the right. It scrolls away with the page.
 * Colors come from the nav-* tokens, which switch to the on-photo colors over the home hero (globals.css).
 * The nav is `isolate`, so the mobile menu's fixed panel sits behind the logo and close button.
 */
export function EditorialNav({
  name,
  sub,
  logo,
  homeHref,
  label,
  links,
  primaryAction,
  openMenuLabel,
  closeMenuLabel,
}: EditorialNavProps) {
  return (
    <header data-editorial-nav="" className="absolute inset-x-0 top-0 z-50">
      <nav
        aria-label={label}
        className="relative isolate border-b border-nav-line transition-colors duration-300 ease-out-expo"
      >
        {/* The bar and its rule run edge to edge; logo, links and button stay inside the content width (DESIGN.md §4). */}
        <div className="mx-auto flex w-full max-w-editorial items-center justify-between gap-4 px-6 py-6 md:px-12">
          {logo ? (
            <Logo
              name={name}
              href={homeHref}
              image={logo}
              className="text-nav-ink focus-visible:outline-nav-accent"
              // A wide logo made for light backgrounds sits on a nav glass plate, so it reads over the hero photo.
              wordmarkClassName="rounded-xl border border-line-glass bg-glass-nav px-3 py-1 backdrop-blur-md focus-visible:outline-nav-accent"
            />
          ) : (
            <Link
              href={homeHref}
              className="flex min-h-11 flex-col justify-center text-nav-ink focus-visible:outline-nav-accent"
            >
              <span className="wordmark whitespace-nowrap">{name}</span>
              {sub ? (
                <span className="wordmark-sub text-nav-muted">{sub}</span>
              ) : null}
            </Link>
          )}

          <div className="flex items-center gap-2 lg:gap-8">
            <NavLinks
              links={links}
              className="hidden gap-8 lg:flex"
              linkClassName={navColor}
            />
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
              buttonClassName={navColor}
              className="lg:hidden"
            />
          </div>
        </div>
      </nav>
    </header>
  );
}
