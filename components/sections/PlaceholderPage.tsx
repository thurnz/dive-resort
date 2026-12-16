import type { Action, Chrome, PlaceholderPageContent } from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CapsLink } from "@/components/ui/CapsLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";

type PlaceholderPageProps = {
  content: PlaceholderPageContent;
  primaryAction: Action;
  homeHref: string;
  homeLabel: string;
  /** `editorial` drops the eyebrow and uses the serif display type (Talim Point). */
  chrome?: Chrome;
};

/** Stand in for sub pages that aren't designed yet: heading, a line of copy, the primary action and a way home. */
export function PlaceholderPage({
  content,
  primaryAction,
  homeHref,
  homeLabel,
  chrome = "standard",
}: PlaceholderPageProps) {
  const editorial = chrome === "editorial";

  return (
    <Section
      className="flex min-h-svh items-center pt-40"
      labelledBy="page-heading"
      container={editorial ? "editorial" : "default"}
    >
      {!editorial && content.eyebrow ? (
        <Eyebrow text={content.eyebrow} />
      ) : null}
      <h1
        id="page-heading"
        className={
          editorial
            ? "max-w-270 display-1 text-ink"
            : "max-w-tagline heading-1 text-ink"
        }
      >
        {content.heading}
      </h1>
      <p
        className={
          editorial
            ? "mt-8 max-w-140 body-lg text-ink-muted"
            : "mt-6 max-w-hero body-lg text-ink-muted"
        }
      >
        {content.body}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <ButtonLink
          href={primaryAction.href}
          variant={editorial ? "editorial" : "primary"}
        >
          {primaryAction.label}
        </ButtonLink>
        {editorial ? (
          <CapsLink href={homeHref} label={homeLabel} />
        ) : (
          <TextLink href={homeHref} label={homeLabel} />
        )}
      </div>
    </Section>
  );
}
