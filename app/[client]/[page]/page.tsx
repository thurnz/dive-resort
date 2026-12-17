import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlaceholderPage } from "@/components/sections/PlaceholderPage";
import { clients, getClient } from "@/content/clients";
import { pageMetadata } from "@/lib/metadata";

/**
 * Opt out of instant navigation validation: the client and page slugs pick the entire page
 * (content, sections, theme), so there is no URL independent App Shell to share across
 * links. Pages are still prerendered per client by generateStaticParams.
 */
export const instant = false;

export function generateStaticParams() {
  return Object.values(clients).flatMap((site) =>
    Object.keys(site.pages).map((page) => ({ client: site.slug, page })),
  );
}

async function resolve(params: PageProps<"/[client]/[page]">["params"]) {
  const { client, page } = await params;
  const site = getClient(client);
  const content = site
    ? Object.hasOwn(site.pages, page) && site.pages[page]
    : undefined;
  return site && content ? { site, content, page } : undefined;
}

export async function generateMetadata({
  params,
}: PageProps<"/[client]/[page]">): Promise<Metadata> {
  const found = await resolve(params);
  if (!found) return {};
  const { site, content, page } = found;
  return pageMetadata(site, {
    title: content.title,
    description: content.description,
    path: `/${site.slug}/${page}`,
  });
}

/** Placeholder sub pages listed in the client config (`pages`). */
export default async function ClientSubPage({
  params,
}: PageProps<"/[client]/[page]">) {
  const found = await resolve(params);
  if (!found) notFound();
  const { site, content } = found;

  return (
    <PlaceholderPage
      content={content}
      primaryAction={site.primaryAction}
      homeHref={`/${site.slug}`}
      homeLabel={site.ui.homeLink}
      chrome={site.chrome}
    />
  );
}
