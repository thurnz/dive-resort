import { QuotesIcon } from "@phosphor-icons/react/ssr";
import type { FeaturedTestimonial } from "@/content/types";
import { Media } from "@/components/ui/Media";

type FeaturedReviewProps = {
  testimonial: FeaturedTestimonial;
  className?: string;
};

/** Sand quote mark, large serif quote, then avatar (when there is one), name and role · city. */
export function FeaturedReview({
  testimonial,
  className,
}: FeaturedReviewProps) {
  const { avatar } = testimonial;

  return (
    <figure className={className}>
      {/* Filled, like the rating star, to match the mockup's solid quote mark. */}
      <QuotesIcon
        size={40}
        weight="fill"
        aria-hidden="true"
        className="text-accent"
      />
      <blockquote className="mt-6 display-3 text-ink">
        <p>{testimonial.quote}</p>
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-4">
        {avatar?.kind === "photo" ? (
          <Media
            image={avatar}
            sizes="48px"
            className="size-12 shrink-0 rounded-full"
          />
        ) : avatar ? (
          // TODO(asset): guest portrait. The 48px circle is too small for the placeholder label.
          <span
            aria-hidden="true"
            className="size-12 shrink-0 rounded-full bg-placeholder-2"
          />
        ) : null}
        <span className="flex flex-col">
          <span className="body-strong text-ink">{testimonial.name}</span>
          <span className="label text-ink-muted">
            {testimonial.details.join(" · ")}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
