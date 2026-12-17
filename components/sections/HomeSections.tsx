import { Fragment } from "react";
import type { HomeSection, SiteContent } from "@/content/types";
import { About } from "./About";
import { Cta } from "./Cta";
import { EditorialAbout } from "./EditorialAbout";
import { EditorialCta } from "./EditorialCta";
import { EditorialFaq } from "./EditorialFaq";
import { EditorialHero } from "./EditorialHero";
import { EditorialProof } from "./EditorialProof";
import { EditorialServices } from "./EditorialServices";
import { EditorialTagline } from "./EditorialTagline";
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
  const layout = site.chrome ?? "standard";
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
      return <Features content={section.content} layout={layout} />;
    case "pricing":
      return <Pricing content={section.content} layout={layout} />;
    case "socialProof":
      return <SocialProof content={section.content} />;
    case "about":
      return <About content={section.content} />;
    case "gallery":
      return <Gallery content={section.content} layout={layout} />;
    case "faq":
      return <Faq content={section.content} />;
    case "cta":
      return <Cta content={section.content} clientSlug={site.slug} />;
    case "editorialHero":
      return (
        <EditorialHero
          content={section.content}
          primaryAction={site.primaryAction}
        />
      );
    case "editorialTagline":
      return <EditorialTagline content={section.content} />;
    case "editorialServices":
      return <EditorialServices content={section.content} />;
    case "editorialProof":
      return <EditorialProof content={section.content} />;
    case "editorialAbout":
      return <EditorialAbout content={section.content} />;
    case "editorialFaq":
      return <EditorialFaq content={section.content} />;
    case "editorialCta":
      return <EditorialCta content={section.content} clientSlug={site.slug} />;
  }
}

/** The client's home page sections, in the order its config lists them. */
export function HomeSections({ site }: HomeSectionsProps) {
  return site.home.map((section) => (
    <Fragment key={section.type}>{renderSection(section, site)}</Fragment>
  ));
}
