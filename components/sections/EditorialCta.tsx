import Link from "next/link";
import { requestAvailability } from "@/app/actions";
import type { EditorialCtaSection } from "@/content/types";
import { BookingBar } from "@/components/booking/BookingBar";
import { Container } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";

type EditorialCtaProps = {
  content: EditorialCtaSection;
  clientSlug: string;
};

/** Full bleed photo, centered headline, the booking bar and a footnote (DESIGN.md §7, CTA and booking bar). */
export function EditorialCta({ content, clientSlug }: EditorialCtaProps) {
  return (
    <section
      id="book"
      aria-labelledby="book-heading"
      className="relative isolate overflow-hidden bg-media-fallback"
    >
      <Media
        image={content.image}
        sizes="100vw"
        className="absolute inset-0 -z-20 items-start justify-end"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-scrim-cta" />

      <Container size="editorial" className="py-16 text-center md:py-24">
        <Reveal>
          <h2 id="book-heading" className="display-1 text-media-ink">
            {content.heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mx-auto mt-6 max-w-140 body-lg text-media-muted">
            {content.subline}
          </p>

          <div className="mt-12">
            <BookingBar
              content={content.form}
              action={requestAvailability.bind(null, clientSlug)}
            />
          </div>

          <p className="mt-6 label text-media-muted">
            {content.footnote}
            {" · "}
            <Link
              href={content.secondary.href}
              className="inline-flex min-h-11 items-center underline underline-offset-4 transition-colors duration-300 ease-out-expo hover:text-media-accent"
            >
              {content.secondary.label}
            </Link>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
