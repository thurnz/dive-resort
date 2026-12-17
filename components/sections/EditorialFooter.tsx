import Link from "next/link";
import type { FooterContent } from "@/content/types";
import { Container } from "@/components/ui/Container";

type EditorialFooterProps = {
  content: FooterContent;
};

const linkClass =
  "inline-flex min-h-11 items-center text-footer-muted transition-colors duration-300 ease-out-expo hover:text-footer-accent";

/** Large wordmark left, link columns right, legal row under a rule (DESIGN.md §7, Footer). */
export function EditorialFooter({ content }: EditorialFooterProps) {
  return (
    <footer className="bg-footer pt-16 pb-8 md:pt-24">
      <Container size="editorial">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="lg:shrink-0">
            {/* Long names wrap on phones (balanced), and stay on one line from md up. */}
            <p className="display-xl text-balance text-footer-ink md:whitespace-nowrap">
              {content.brand}
            </p>
            <p className="mt-4 max-w-sm label text-footer-muted">
              {content.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:flex md:gap-16">
            {content.columns.map((column) => (
              <nav key={column.heading} aria-label={column.heading}>
                <h2 className="overline-label text-footer-heading">
                  {column.heading}
                </h2>
                {/* TODO(design): links are 12px apart in DESIGN.md §7; each keeps a 44px touch target (AGENTS.md §11), so rows sit 44px apart. */}
                <ul className="mt-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={`${linkClass} label`}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            {/* Full row on phones, so long contact lines (emails) don't break. */}
            <div className="col-span-2">
              <h2 className="overline-label text-footer-heading">
                {content.visit.heading}
              </h2>
              <address className="mt-4 flex flex-col gap-3 label wrap-anywhere text-footer-muted not-italic">
                <span>
                  {content.visit.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
                {content.visit.contact.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-footer-line pt-6 md:mt-24 md:flex-row md:items-center md:justify-between">
          <p className="caption text-footer-muted">{content.copyright}</p>
          <nav aria-label={content.legalLabel}>
            <ul className="flex flex-wrap gap-x-6">
              {[...content.legal, ...content.social].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`${linkClass} caption underline underline-offset-4`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
