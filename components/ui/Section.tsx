import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

type SectionTone = "abyss" | "trench";

type SectionProps = {
  id?: string;
  labelledBy?: string;
  tone?: SectionTone;
  className?: string;
  children: ReactNode;
};

const tones: Record<SectionTone, string> = {
  abyss: "bg-abyss",
  trench: "bg-trench",
};

/** Vertical rhythm (96px desktop, 64px phone), container and the one time reveal on scroll. */
export function Section({
  id,
  labelledBy,
  tone = "abyss",
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-16 md:py-24", tones[tone], className)}
    >
      <Container>
        <Reveal>{children}</Reveal>
      </Container>
    </section>
  );
}
