import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/sections/PlaceholderPage";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

const page = site.pages.courses;

export const metadata: Metadata = pageMetadata(page);

export default function CoursesPage() {
  return (
    <PlaceholderPage
      content={page}
      primaryAction={site.primaryAction}
      homeLabel={site.ui.homeLink}
    />
  );
}
