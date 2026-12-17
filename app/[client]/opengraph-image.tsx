import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { clientSlugs, findHomeSection, getClient } from "@/content/clients";
import { BrandMark, loadLogo } from "@/lib/brand";

export const alt = "Dive center website demo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return clientSlugs.map((client) => ({ client }));
}

type OpengraphImageProps = {
  params: Promise<{ client: string }>;
};

/** Shared Open Graph image for every page of a client. TODO(asset): swap for a hero photo crop. */
export default async function OpengraphImage({ params }: OpengraphImageProps) {
  const site = getClient((await params).client);
  if (!site) notFound();
  const hero = findHomeSection(site, "hero")?.content;
  const headline = (hero ?? findHomeSection(site, "editorialHero")?.content)
    ?.headline;
  const { brand } = site;
  const logoSrc = await loadLogo(brand);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: brand.background,
        color: brand.foreground,
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36 }}
      >
        <BrandMark brand={brand} size={48} logoSrc={logoSrc} />
        {site.shortName}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 72, lineHeight: 1, letterSpacing: "-0.02em" }}>
          {headline ? headline.join(" ") : site.title}
        </div>
        <div style={{ fontSize: 28, color: brand.muted }}>
          {hero?.eyebrow ?? site.description}
        </div>
      </div>
    </div>,
    size,
  );
}
