import { ArrowRightIcon, StarIcon } from "@phosphor-icons/react/ssr";
import type { Action, Hero as HeroContent } from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

type HeroProps = {
  content: HeroContent;
  primaryAction: Action;
};

export function Hero({ content, primaryAction }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-svh items-end overflow-hidden bg-reef md:min-h-225"
    >
      {/* TODO(asset): muted looping hero video with a still poster (priority), paused for reduced motion and save data. */}
      <ImagePlaceholder
        image={content.image}
        className="absolute inset-0 -z-20 items-start pt-40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-scrim-hero"
      />

      <Container className="pt-40 pb-16 md:pb-24">
        <p className="mb-3 eyebrow text-lagoon">{content.eyebrow}</p>
        <h1
          id="hero-heading"
          className="max-w-hero bg-linear-to-r from-heading-from to-heading-to bg-clip-text heading-1 text-transparent"
        >
          {content.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-hero body-lg text-mist">{content.subline}</p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <ButtonLink href={primaryAction.href}>
            {primaryAction.label}
            <ArrowRightIcon size={18} aria-hidden="true" />
          </ButtonLink>
          <p className="flex items-center gap-2 label text-mist">
            <span className="flex gap-0.5 text-sun" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((star) => (
                <StarIcon key={star} size={16} weight="fill" />
              ))}
            </span>
            {content.rating}
          </p>
        </div>
      </Container>
    </section>
  );
}
