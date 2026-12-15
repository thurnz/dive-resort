import type { ServicesSection } from "@/content/types";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { ServiceCard } from "./ServiceCard";

type ServicesProps = {
  content: ServicesSection;
};

export function Services({ content }: ServicesProps) {
  return (
    <Section id="services" labelledBy="services-heading">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow text={content.eyebrow} />
          <h2 id="services-heading" className="heading-2 text-foam">
            {content.heading}
          </h2>
        </div>
        <p className="max-w-sm body text-tide">{content.intro}</p>
      </div>

      <ul className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {content.items.map((service) => (
          <li key={service.href}>
            <ServiceCard service={service} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
