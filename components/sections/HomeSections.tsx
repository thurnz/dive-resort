import { Fragment } from "react";
import type { HomeSection, SiteContent } from "@/content/types";
import { About } from "./About";
import { Cta } from "./Cta";
import { Faq } from "./Faq";
import { Features } from "./Features";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { Pricing } from "./Pricing";
import { Services } from "./Services";
import { SocialProof } from "./SocialProof";
import { Tagline } from "./Tagline";

type HomeSectionsProps = {
  site: SiteContent;
};

function renderSection(section: HomeSection, site: SiteContent) {
  switch (section.type) {
    case "hero":
      return (
        <Hero content={section.content} primaryAction={site.primaryAction} />
      );
    case "tagline":
      return <Tagline content={section.content} />;
    case "services":
      return <Services content={section.content} />;
    case "features":
      return <Features content={section.content} />;
    case "pricing":
      return <Pricing content={section.content} />;
    case "socialProof":
      return <SocialProof content={section.content} />;
    case "about":
      return <About content={section.content} />;
    case "gallery":
      return <Gallery content={section.content} />;
    case "faq":
      return <Faq content={section.content} />;
    case "cta":
      return <Cta content={section.content} clientSlug={site.slug} />;
  }
}

/** The client's home page sections, in the order its config lists them. */
export function HomeSections({ site }: HomeSectionsProps) {
  return site.home.map((section) => (
    <Fragment key={section.type}>{renderSection(section, site)}</Fragment>
  ));
}
