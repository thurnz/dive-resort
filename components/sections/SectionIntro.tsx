import type { Chrome } from "@/content/types";
import { EditorialSectionHeader } from "./EditorialSectionHeader";
import { SectionHeader } from "./SectionHeader";

type SectionIntroProps = {
  id: string;
  eyebrow?: string;
  heading: string;
  intro: string;
  layout: Chrome;
};

/** The section header for the client's layout: eyebrow header (standard) or hairline header without eyebrow (editorial). */
export function SectionIntro({ layout, eyebrow, ...props }: SectionIntroProps) {
  return layout === "editorial" ? (
    <EditorialSectionHeader {...props} />
  ) : (
    <SectionHeader eyebrow={eyebrow} {...props} />
  );
}
