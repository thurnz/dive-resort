import { ArrowRightIcon, StarIcon } from "@phosphor-icons/react/ssr";
import type {
  Action,
  EditorialHero as EditorialHeroContent,
} from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Media } from "@/components/ui/Media";

type EditorialHeroProps = {
  content: EditorialHeroContent;
  primaryAction: Action;
};

/** Full bleed photo, content anchored bottom left inside the editorial container, like the nav (DESIGN.md §7, Hero). */
export function EditorialHero({ content, primaryAction }: EditorialHeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      // data-over-media switches the editorial nav to its on-photo colors (globals.css).
      data-over-media=""
      className="relative isolate flex min-h-svh items-end overflow-hidden bg-media-fallback md:min-h-230"
    >
      {/* TODO(asset): muted looping hero video with a still poster (priority), paused for reduced motion and save data. */}
      <Media
        image={content.image}
        sizes="100vw"
        priority
        className="absolute inset-0 -z-20 items-start pt-40 md:items-center md:pt-6"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-scrim-hero"
      />

      <div className="mx-auto w-full max-w-editorial px-6 pt-24 pb-16 md:px-12">
        <h1
          id="hero-heading"
          className="max-w-hero-heading bg-linear-to-r from-heading-from to-heading-to bg-clip-text display-1 text-transparent"
        >
          {content.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p className="mt-8 max-w-hero-sub body-lg text-media-muted">
          {content.subline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-8">
          <ButtonLink href={primaryAction.href} variant="editorial">
            {primaryAction.label}
            <ArrowRightIcon size={18} aria-hidden="true" />
          </ButtonLink>
          {content.proof ? (
            <p className="flex items-center gap-2 label text-media-muted">
              {content.proof.star ? (
                <StarIcon
                  size={16}
                  weight="fill"
                  aria-hidden="true"
                  className="text-media-accent"
                />
              ) : null}
              {content.proof.text}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
