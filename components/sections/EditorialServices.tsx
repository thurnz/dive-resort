import type { EditorialServicesSection } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { EditorialSectionHeader } from "./EditorialSectionHeader";
import { EditorialServiceColumn } from "./EditorialServiceColumn";

type EditorialServicesProps = {
  content: EditorialServicesSection;
};

/**
 * Header row under a hairline, then tall photo columns (DESIGN.md §7, Service column).
 * The hairline is the section's top edge, so there is no top padding above it.
 * Columns need 360px each, so three across only fit from xl; they stack below that.
 */
export function EditorialServices({ content }: EditorialServicesProps) {
  return (
    <Section
      id="services"
      labelledBy="services-heading"
      container="editorial"
      className="pt-0 md:pt-0"
    >
      <EditorialSectionHeader
        id="services-heading"
        heading={content.heading}
        intro={content.intro}
      />

      <ul className="mt-8 grid gap-8 md:mt-12 xl:grid-cols-3 xl:gap-6">
        {content.items.map((service) => (
          <li key={service.title}>
            <EditorialServiceColumn service={service} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
