import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/sections/PlaceholderPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: site.ui.notFound.title,
  description: site.ui.notFound.description,
};

export default function NotFound() {
  return (
    <PlaceholderPage
      content={site.ui.notFound}
      primaryAction={site.primaryAction}
      homeLabel={site.ui.homeLink}
    />
  );
}
