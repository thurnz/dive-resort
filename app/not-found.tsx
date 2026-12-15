import type { Metadata } from "next";
import { SkipLink } from "@/components/layout/SkipLink";
import { PlaceholderPage } from "@/components/sections/PlaceholderPage";
import { demoIndex } from "@/content/demos";

export const metadata: Metadata = {
  title: demoIndex.notFound.title,
  description: demoIndex.notFound.description,
};

/** 404 for URLs outside any client, such as /unknown-client. Client 404s: app/[client]/not-found.tsx. */
export default function NotFound() {
  return (
    <>
      <SkipLink label={demoIndex.skipLink} />
      <main id="main" tabIndex={-1} className="outline-none">
        <PlaceholderPage
          content={demoIndex.notFound}
          primaryAction={{ label: demoIndex.homeLabel, href: "/" }}
          homeHref="/"
          homeLabel={demoIndex.homeLabel}
        />
      </main>
    </>
  );
}
