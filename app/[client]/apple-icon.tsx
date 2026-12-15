import { notFound } from "next/navigation";
import { clientSlugs, getClient } from "@/content/clients";
import { brandIcon } from "@/lib/brand-images";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export function generateStaticParams() {
  return clientSlugs.map((client) => ({ client }));
}

type AppleIconProps = {
  params: Promise<{ client: string }>;
};

export default async function AppleIcon({ params }: AppleIconProps) {
  const site = getClient((await params).client);
  if (!site) notFound();
  return brandIcon(site.brand, 180, { markScale: 0.67 });
}
