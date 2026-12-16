import type { EditorialProofSection } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { FeaturedReview } from "./FeaturedReview";

type EditorialProofProps = {
  content: EditorialProofSection;
};

/** Featured review beside a hairline stats list, then two smaller reviews (DESIGN.md §7, Social proof). */
export function EditorialProof({ content }: EditorialProofProps) {
  return (
    <Section id="reviews" labelledBy="reviews-heading" container="editorial">
      <h2 id="reviews-heading" className="sr-only">
        {content.heading}
      </h2>

      <div className="grid gap-8 lg:grid-cols-3 lg:gap-16">
        <FeaturedReview
          testimonial={content.featured}
          className="lg:col-span-2"
        />

        <dl className="border-b border-hairline">
          {content.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-between gap-6 border-t border-hairline py-6"
            >
              <dt className="label text-ink-muted">{stat.label}</dt>
              <dd className="display-3 text-ink">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ul className="mt-16 grid gap-8 md:mt-24 md:grid-cols-2 md:gap-16">
        {content.testimonials.map((testimonial) => (
          <li key={testimonial.name} className="border-t border-hairline pt-8">
            <figure>
              <blockquote className="body-lg text-media-muted">
                <p>“{testimonial.quote}”</p>
              </blockquote>
              <figcaption className="mt-6 label text-ink-muted">
                <span className="font-semibold text-ink">
                  {testimonial.name}
                </span>
                {" · "}
                {testimonial.details.join(", ")}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
