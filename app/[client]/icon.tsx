import { notFound } from "next/navigation";
import { clientSlugs, getClient } from "@/content/clients";
import { brandIcon } from "@/lib/brand-images";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export function generateStaticParams() {
  return clientSlugs.map((client) => ({ client }));
}

type IconProps = {
  params: Promise<{ client: string }>;
};

export default async function Icon({ params }: IconProps) {
  const site = getClient((await params).client);
  if (!site) notFound();
  return brandIcon(site.brand, 32, { radius: 8 });
}
