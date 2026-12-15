import { SkipLink } from "@/components/layout/SkipLink";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { clients } from "@/content/clients";
import { demoIndex } from "@/content/demos";

/** Internal index of client demos (noindex, like everything here). */
export default function DemoIndexPage() {
  return (
    <>
      <SkipLink label={demoIndex.skipLink} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Section
          className="flex min-h-svh items-center"
          labelledBy="index-heading"
        >
          <p className="mb-3 eyebrow text-accent">{demoIndex.eyebrow}</p>
          <h1 id="index-heading" className="heading-1 text-ink">
            {demoIndex.heading}
          </h1>
          <p className="mt-6 max-w-hero body-lg text-ink-muted">
            {demoIndex.intro}
          </p>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 md:gap-6">
            {Object.values(clients).map((site) => (
              <li
                key={site.slug}
                className="flex flex-col gap-2 rounded-3xl border border-line-subtle bg-card p-8"
              >
                <h2 className="heading-6 text-ink">{site.name}</h2>
                <p className="body text-ink-muted">{site.description}</p>
                <TextLink href={`/${site.slug}`} label={demoIndex.openLabel} />
              </li>
            ))}
          </ul>
        </Section>
      </main>
    </>
  );
}
