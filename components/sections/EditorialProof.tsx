import type { EditorialProofSection, Stat } from "@/content/types";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { FeaturedReview } from "./FeaturedReview";

type EditorialProofProps = {
  content: EditorialProofSection;
};

/**
 * Featured review beside a hairline stats list, then two smaller reviews (DESIGN.md §7, Social proof).
 * Without reviews, the heading shows on the left and the stats list sits right, laid out like the FAQ.
 */
export function EditorialProof({ content }: EditorialProofProps) {
  const { featured, testimonials = [] } = content;

  return (
    <Section id="reviews" labelledBy="reviews-heading" container="editorial">
      <div className="grid gap-8 lg:grid-cols-3 lg:gap-16">
        {featured ? (
          <>
            <h2 id="reviews-heading" className="sr-only">
              {content.heading}
            </h2>
            <FeaturedReview testimonial={featured} className="lg:col-span-2" />
            <StatList stats={content.stats} />
          </>
        ) : (
          <>
            <h2 id="reviews-heading" className="max-w-110 display-2 text-ink">
              {content.heading}
            </h2>
            <StatList stats={content.stats} className="lg:col-span-2" />
          </>
        )}
      </div>

      {testimonials.length > 0 ? (
        <ul className="mt-16 grid gap-8 md:mt-24 md:grid-cols-2 md:gap-16">
          {testimonials.map((testimonial) => (
            <li
              key={testimonial.name}
              className="border-t border-hairline pt-8"
            >
              <figure>
                <blockquote className="body-lg text-ink-soft">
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
      ) : null}
    </Section>
  );
}

type StatListProps = {
  stats: Stat[];
  className?: string;
};

/** Hairline rows: label left, value right; rules above every row and below the last. */
function StatList({ stats, className }: StatListProps) {
  return (
    <dl className={cn("border-b border-hairline", className)}>
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex items-center justify-between gap-6 border-t border-hairline py-6"
        >
          <dt className="label text-ink-muted">{stat.label}</dt>
          <dd className="display-3 text-ink">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
