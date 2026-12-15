import type { Tagline as TaglineContent } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { TaglineWords } from "./TaglineWords";

type TaglineProps = {
  content: TaglineContent;
};

/** No section reveal here: the word by word reveal is this section's motion. */
export function Tagline({ content }: TaglineProps) {
  return (
    <section className="bg-abyss py-16 md:py-24">
      <Container>
        <p className="max-w-tagline heading-1">
          <span className="text-foam">{content.lead}</span>{" "}
          <TaglineWords text={content.rest} />
        </p>
      </Container>
    </section>
  );
}
