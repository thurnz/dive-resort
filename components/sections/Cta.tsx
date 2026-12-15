import {
  ChatCircleIcon,
  PhoneIcon,
  ShieldCheckIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import type { CtaSection } from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { CtaForm } from "./CtaForm";

type CtaProps = {
  content: CtaSection;
  clientSlug: string;
};

const secondaryIcons: Record<CtaSection["secondary"]["icon"], Icon> = {
  chat: ChatCircleIcon,
  whatsapp: WhatsappLogoIcon,
  phone: PhoneIcon,
};

export function Cta({ content, clientSlug }: CtaProps) {
  const SecondaryIcon = secondaryIcons[content.secondary.icon];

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

      <Container className="py-16 md:py-24">
        <Reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="book-heading" className="heading-1 text-media-ink">
              {content.heading.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="mt-6 max-w-md body-lg text-media-muted">
              {content.subline}
            </p>
            <p className="mt-6 flex items-center gap-2 label text-highlight">
              <ShieldCheckIcon size={18} aria-hidden="true" />
              {content.guarantee}
            </p>
            <ButtonLink
              href={content.secondary.href}
              variant="secondary"
              className="mt-8"
            >
              <SecondaryIcon size={20} aria-hidden="true" />
              {content.secondary.label}
            </ButtonLink>
          </div>

          <div className="rounded-3xl border border-line-glass bg-glass-form p-8 backdrop-blur-lg">
            <CtaForm form={content.form} clientSlug={clientSlug} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
