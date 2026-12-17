import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container, type ContainerSize } from "./Container";
import { Reveal } from "./Reveal";

type SectionTone = "page" | "band";

type SectionProps = {
  id?: string;
  labelledBy?: string;
  tone?: SectionTone;
  container?: ContainerSize;
  className?: string;
  children: ReactNode;
};

const tones: Record<SectionTone, string> = {
  page: "bg-page",
  band: "bg-band",
};

/** Vertical rhythm (96px desktop, 64px phone), container and the one time reveal on scroll. */
export function Section({
  id,
  labelledBy,
  tone = "page",
  container = "default",
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-16 md:py-24", tones[tone], className)}
    >
      <Container size={container}>
        <Reveal>{children}</Reveal>
      </Container>
    </section>
  );
}
