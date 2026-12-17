import Link from "next/link";
import { requestAvailability, sendInquiry } from "@/app/actions";
import type { EditorialCtaSection } from "@/content/types";
import { BookingBar } from "@/components/booking/BookingBar";
import { InquiryForm } from "@/components/booking/InquiryForm";
import { Container } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type EditorialCtaProps = {
  content: EditorialCtaSection;
  clientSlug: string;
};

/**
 * Full bleed photo, headline, the form and a footnote (Talim DESIGN.md §7, CTA and booking bar).
 * A booking form is the one row glass bar under a centered headline. An inquiry form stacks the same
 * way on phones and tablets; from lg the headline and footnote sit left and the glass panel right.
 */
export function EditorialCta({ content, clientSlug }: EditorialCtaProps) {
  const { form } = content;
  const isInquiry = form.kind === "inquiry";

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

      <Container size="editorial" className="py-16 md:py-24">
        <Reveal
          className={cn(
            "text-center",
            isInquiry &&
              "lg:grid lg:grid-cols-2 lg:items-center lg:gap-16 lg:text-left",
          )}
        >
          <div>
            <h2 id="book-heading" className="display-1 text-media-ink">
              {content.heading.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p
              className={cn(
                "mx-auto mt-6 max-w-140 body-lg text-media-muted",
                isInquiry && "lg:mx-0",
              )}
            >
              {content.subline}
            </p>
            {isInquiry && (
              <Footnote content={content} className="hidden lg:block" />
            )}
          </div>

          <div className={cn("mt-12", isInquiry && "lg:mt-0")}>
            {form.kind === "booking" ? (
              <BookingBar
                content={form}
                action={requestAvailability.bind(null, clientSlug)}
              />
            ) : (
              <div className="mx-auto max-w-160 rounded-3xl border border-line-glass bg-glass-form p-6 text-left backdrop-blur-lg md:p-8">
                <InquiryForm
                  content={form}
                  action={sendInquiry.bind(null, clientSlug)}
                />
              </div>
            )}
          </div>

          <Footnote
            content={content}
            className={cn(isInquiry && "lg:hidden")}
          />
        </Reveal>
      </Container>
    </section>
  );
}

type FootnoteProps = {
  content: EditorialCtaSection;
  className?: string;
};

function Footnote({ content, className }: FootnoteProps) {
  return (
    <p className={cn("mt-6 label text-media-muted", className)}>
      {content.footnote}
      {" · "}
      <Link
        href={content.secondary.href}
        className="inline-flex min-h-11 items-center underline underline-offset-4 transition-colors duration-300 ease-out-expo hover:text-media-accent"
      >
        {content.secondary.label}
      </Link>
    </p>
  );
}
