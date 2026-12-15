import type { Action, PlaceholderPageContent } from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";

type PlaceholderPageProps = {
  content: PlaceholderPageContent;
  primaryAction: Action;
  homeHref: string;
  homeLabel: string;
};

/** Stand in for sub pages that aren't designed yet: heading, a line of copy, the primary action and a way home. */
export function PlaceholderPage({
  content,
  primaryAction,
  homeHref,
  homeLabel,
}: PlaceholderPageProps) {
  return (
    <Section
      className="flex min-h-svh items-center pt-40"
      labelledBy="page-heading"
    >
      <Eyebrow text={content.eyebrow} />
      <h1 id="page-heading" className="max-w-tagline heading-1 text-ink">
        {content.heading}
      </h1>
      <p className="mt-6 max-w-hero body-lg text-ink-muted">{content.body}</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <ButtonLink href={primaryAction.href}>{primaryAction.label}</ButtonLink>
        <TextLink href={homeHref} label={homeLabel} />
      </div>
    </Section>
  );
}
