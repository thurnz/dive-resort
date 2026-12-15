import type { AboutSection } from "@/content/types";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Media } from "@/components/ui/Media";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";

type AboutProps = {
  content: AboutSection;
};

export function About({ content }: AboutProps) {
  return (
    <Section id="about" labelledBy="about-heading" tone="band">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <Media
          image={content.image}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="aspect-5/4 rounded-3xl"
        />
        <div>
          <Eyebrow text={content.eyebrow} />
          <h2 id="about-heading" className="heading-2 text-ink">
            {content.heading}
          </h2>
          <div className="mt-6 flex flex-col gap-4">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph} className="body text-ink-muted">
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
