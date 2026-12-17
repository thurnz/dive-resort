import type { EditorialAboutSection } from "@/content/types";
import { CapsLink } from "@/components/ui/CapsLink";
import { Section } from "@/components/ui/Section";
import { AboutCollage } from "./AboutCollage";

type EditorialAboutProps = {
  content: EditorialAboutSection;
};

/** Story text left, overlapping photo collage right, on the trench band (DESIGN.md §7, About collage). */
export function EditorialAbout({ content }: EditorialAboutProps) {
  return (
    <Section
      id="about"
      labelledBy="about-heading"
      tone="band"
      container="editorial"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-16">
        <div className="lg:max-w-130 lg:shrink-0">
          <h2 id="about-heading" className="display-2 text-ink">
            {content.heading}
          </h2>
          <div className="mt-6 flex flex-col gap-4">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph} className="body text-ink-muted">
                {paragraph}
              </p>
            ))}
          </div>
          <CapsLink
            href={content.link.href}
            label={content.link.label}
            className="mt-6"
          />
        </div>

        <AboutCollage
          mainImage={content.mainImage}
          detailImage={content.detailImage}
          badge={content.badge}
          className="lg:flex-1"
        />
      </div>
    </Section>
  );
}
