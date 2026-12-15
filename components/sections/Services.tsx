import type { ServicesSection } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "./SectionHeader";
import { ServiceCard } from "./ServiceCard";

type ServicesProps = {
  content: ServicesSection;
};

export function Services({ content }: ServicesProps) {
  return (
    <Section id="services" labelledBy="services-heading">
      <SectionHeader
        id="services-heading"
        eyebrow={content.eyebrow}
        heading={content.heading}
        intro={content.intro}
      />

      <ul className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {content.items.map((service) => (
          <li key={service.title}>
            <ServiceCard service={service} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
