import type { Chrome, PricingSection } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { PriceGroupCard } from "./PriceGroupCard";
import { SectionIntro } from "./SectionIntro";

type PricingProps = {
  content: PricingSection;
  /** `editorial` swaps the eyebrow header for the hairline header and uses the editorial container. */
  layout?: Chrome;
};

/** Price list grouped by who it's for, with what each price includes beside it. */
export function Pricing({ content, layout = "standard" }: PricingProps) {
  return (
    <Section
      id="pricing"
      labelledBy="pricing-heading"
      container={layout === "editorial" ? "editorial" : "default"}
    >
      <SectionIntro
        layout={layout}
        id="pricing-heading"
        eyebrow={content.eyebrow}
        heading={content.heading}
        intro={content.intro}
      />

      <ul className="mt-8 grid gap-4 md:mt-12 md:gap-6 lg:grid-cols-3">
        {content.groups.map((group) => (
          <li key={group.title}>
            <PriceGroupCard
              group={group}
              includesLabel={content.includesLabel}
            />
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-2 md:mt-12">
        {content.footnotes.map((note) => (
          <p key={note} className="max-w-3xl body-sm text-ink-muted">
            {note}
          </p>
        ))}
        <TextLink href={content.link.href} label={content.link.label} />
      </div>
    </Section>
  );
}
