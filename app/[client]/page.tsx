import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeSections } from "@/components/sections/HomeSections";
import { getClient } from "@/content/clients";
import { pageMetadata } from "@/lib/metadata";

/**
 * Opt out of instant navigation validation: the client slug picks the entire page
 * (content, sections, theme), so there is no URL independent App Shell to share across
 * links. Pages are still prerendered per client by generateStaticParams.
 */
export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/[client]">): Promise<Metadata> {
  const site = getClient((await params).client);
  if (!site) return {};
  return {
    ...pageMetadata(site, {
      title: site.title,
      description: site.description,
      path: `/${site.slug}`,
    }),
    title: { absolute: site.title },
  };
}

export default async function ClientHomePage({
  params,
}: PageProps<"/[client]">) {
  const site = getClient((await params).client);
  if (!site) notFound();

  return <HomeSections site={site} />;
}
