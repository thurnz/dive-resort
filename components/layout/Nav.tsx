import type { Action, SiteContent } from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

type NavProps = {
  name: string;
  homeHref: string;
  logo?: SiteContent["logo"];
  label: string;
  links: Action[];
  primaryAction: Action;
  openMenuLabel: string;
  closeMenuLabel: string;
};

/**
 * Floating glass pill (DESIGN.md §7, Navigation).
 * The glass sits on its own layer: a backdrop-filter on the pill itself would trap
 * the mobile menu's fixed panel inside the pill.
 */
export function Nav({
  name,
  homeHref,
  logo,
  label,
  links,
  primaryAction,
  openMenuLabel,
  closeMenuLabel,
}: NavProps) {
  return (
    <header className="fixed inset-x-0 top-6 z-50 flex justify-center px-3">
      <nav
        aria-label={label}
        className="relative isolate flex items-center gap-2 rounded-full py-2 pr-2 pl-4 md:pl-6 lg:gap-8"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 rounded-full border border-line-glass bg-glass-nav backdrop-blur-lg"
        />
        <div className="mr-2 lg:mr-0">
          <Logo name={name} href={homeHref} image={logo} />
        </div>
        <NavLinks links={links} className="hidden lg:flex" />
        <ButtonLink href={primaryAction.href} variant="nav">
          {primaryAction.label}
        </ButtonLink>
        <MobileMenu
          links={links}
          openLabel={openMenuLabel}
          closeLabel={closeMenuLabel}
          className="lg:hidden"
        />
      </nav>
    </header>
  );
}
