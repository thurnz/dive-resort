import Link from "next/link";
import type { Action, FooterContent } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type FooterProps = {
  content: FooterContent;
};

const linkClass =
  "inline-flex min-h-11 items-center text-footer-muted transition-colors duration-300 ease-out-expo hover:text-footer-accent";

type FooterLinksProps = {
  links: Action[];
  className: string;
};

function FooterLinks({ links, className }: FooterLinksProps) {
  return links.map((link) => (
    <li key={link.label}>
      <Link href={link.href} className={cn(linkClass, className)}>
        {link.label}
      </Link>
    </li>
  ));
}

export function Footer({ content }: FooterProps) {
  return (
    <footer className="bg-footer pt-16 pb-8">
      <Container>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-2">
            <p className="heading-6 text-footer-ink">{content.brand}</p>
            <p className="max-w-xs body-sm text-footer-muted">
              {content.description}
            </p>
          </div>

          {content.columns.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <h2 className="label-strong text-footer-ink">{column.heading}</h2>
              <ul className="mt-2">
                <FooterLinks links={column.links} className="body-sm" />
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="label-strong text-footer-ink">
              {content.visit.heading}
            </h2>
            <address className="mt-3 flex flex-col gap-2 body-sm text-footer-muted not-italic">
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

        <div className="mt-12 flex flex-col gap-4 border-t border-footer-line pt-6 md:flex-row md:items-center md:justify-between">
          <p className="caption text-footer-muted">{content.copyright}</p>
          <nav aria-label={content.legalLabel}>
            <ul className="flex flex-wrap gap-x-6">
              <FooterLinks
                links={[...content.legal, ...content.social]}
                className="caption"
              />
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
