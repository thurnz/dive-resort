import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Cta } from "@/components/sections/Cta";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { SocialProof } from "@/components/sections/SocialProof";
import { Tagline } from "@/components/sections/Tagline";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({
    title: site.title,
    description: site.description,
    path: "/",
  }),
  title: { absolute: site.title },
};

export default function HomePage() {
  return (
    <>
      <Hero content={site.hero} primaryAction={site.primaryAction} />
      <Tagline content={site.tagline} />
      <Services content={site.services} />
      <SocialProof content={site.socialProof} />
      <About content={site.about} />
      <Faq content={site.faq} />
      <Cta content={site.cta} />
    </>
  );
}
