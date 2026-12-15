import type { SocialProofSection } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { TestimonialCard } from "./TestimonialCard";

type SocialProofProps = {
  content: SocialProofSection;
};

export function SocialProof({ content }: SocialProofProps) {
  return (
    <Section id="reviews" labelledBy="reviews-heading">
      <h2 id="reviews-heading" className="sr-only">
        {content.heading}
      </h2>

      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
        {content.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-2">
            <dt className="body-sm text-tide">{stat.label}</dt>
            <dd className="order-first stat text-foam">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-12 grid gap-4 md:mt-16 md:gap-6 lg:grid-cols-3">
        {content.testimonials.map((testimonial) => (
          <li key={testimonial.name}>
            <TestimonialCard testimonial={testimonial} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
