import type { SocialProofSection } from "@/content/types";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";
import { TestimonialCard } from "./TestimonialCard";

type SocialProofProps = {
  content: SocialProofSection;
};

export function SocialProof({ content }: SocialProofProps) {
  const hasStats = content.stats.length > 0;
  const hasTestimonials = content.testimonials.length > 0;

  return (
    <Section id="reviews" labelledBy="reviews-heading">
      <div className={cn(!content.headingVisible && "sr-only")}>
        {content.eyebrow ? <Eyebrow text={content.eyebrow} /> : null}
        <h2 id="reviews-heading" className="heading-2 text-ink">
          {content.heading}
        </h2>
      </div>

      {hasStats ? (
        <dl
          className={cn(
            "grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4",
            content.headingVisible && "mt-8 md:mt-12",
          )}
        >
          {content.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <dt className="body-sm text-ink-muted">{stat.label}</dt>
              <dd className="order-first stat text-ink">{stat.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {hasTestimonials ? (
        <ul
          className={cn(
            "grid gap-4 md:gap-6 lg:grid-cols-3",
            hasStats
              ? "mt-12 md:mt-16"
              : content.headingVisible && "mt-8 md:mt-12",
          )}
        >
          {content.testimonials.map((testimonial) => (
            <li key={testimonial.name}>
              <TestimonialCard testimonial={testimonial} />
            </li>
          ))}
        </ul>
      ) : null}
    </Section>
  );
}
