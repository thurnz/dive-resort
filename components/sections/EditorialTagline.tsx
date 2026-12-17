import type { Tagline as TaglineContent } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { TaglineWords } from "./TaglineWords";

type EditorialTaglineProps = {
  content: TaglineContent;
};

/** One large two tone statement (DESIGN.md §7, Tagline). The word reveal is this section's motion. */
export function EditorialTagline({ content }: EditorialTaglineProps) {
  return (
    <section className="bg-page py-16 md:py-24">
      <Container size="editorial">
        <p className="max-w-270 display-1">
          <span className="text-ink">{content.lead}</span>{" "}
          {/* foam-dim in DESIGN.md §2 is foam at 28%, animated as opacity. */}
          <TaglineWords text={content.rest} dimClassName="opacity-28" />
        </p>
      </Container>
    </section>
  );
}
