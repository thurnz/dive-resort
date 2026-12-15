import type { AboutSection } from "@/content/types";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";

type AboutProps = {
  content: AboutSection;
};

export function About({ content }: AboutProps) {
  return (
    <Section id="about" labelledBy="about-heading" tone="trench">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <ImagePlaceholder
          image={content.image}
          className="aspect-5/4 rounded-3xl"
        />
        <div>
          <Eyebrow text={content.eyebrow} />
          <h2 id="about-heading" className="heading-2 text-foam">
            {content.heading}
          </h2>
          <div className="mt-6 flex flex-col gap-4">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph} className="body text-tide">
                {paragraph}
              </p>
            ))}
          </div>
          <TextLink
            href={content.link.href}
            label={content.link.label}
            className="mt-4"
          />
        </div>
      </div>
    </Section>
  );
}
