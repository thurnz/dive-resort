import type { Testimonial } from "@/content/types";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <figure className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-line-subtle bg-card p-8 elevation-card">
      <blockquote className="quote text-ink">
        <p>&quot;{testimonial.quote}&quot;</p>
      </blockquote>
      <figcaption className="flex items-center gap-3">
        {/* TODO(asset): guest photo, 40px round, with the guest's consent. */}
        <span
          aria-hidden="true"
          className="size-10 shrink-0 rounded-full bg-placeholder-2"
        />
        <span className="flex flex-col">
          <span className="label-strong text-ink">{testimonial.name}</span>
          <span className="caption text-ink-muted">
            {testimonial.details.join(" · ")}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
