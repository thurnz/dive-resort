import { ChatCircleIcon, ShieldCheckIcon } from "@phosphor-icons/react/ssr";
import type { CtaSection } from "@/content/types";
import { BookingForm } from "@/components/booking/BookingForm";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Reveal } from "@/components/ui/Reveal";

type CtaProps = {
  content: CtaSection;
};

export function Cta({ content }: CtaProps) {
  return (
    <section
      id="book"
      aria-labelledby="book-heading"
      className="relative isolate overflow-hidden bg-reef"
    >
      <ImagePlaceholder
        image={content.image}
        className="absolute inset-0 -z-20 items-start justify-end"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-scrim-cta" />

      <Container className="py-16 md:py-24">
        <Reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="book-heading" className="heading-1 text-foam">
              {content.heading.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="mt-6 max-w-md body-lg text-mist">{content.subline}</p>
            <p className="mt-6 flex items-center gap-2 label text-sun">
              <ShieldCheckIcon size={18} aria-hidden="true" />
              {content.guarantee}
            </p>
            <ButtonLink
              href={content.secondary.href}
              variant="secondary"
              className="mt-8"
            >
              <ChatCircleIcon size={20} aria-hidden="true" />
              {content.secondary.label}
            </ButtonLink>
          </div>

          <div className="rounded-3xl border border-line-glass bg-glass-form p-8 backdrop-blur-lg">
            <BookingForm content={content.form} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
