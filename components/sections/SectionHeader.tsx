import { Eyebrow } from "@/components/ui/Eyebrow";

type SectionHeaderProps = {
  id: string;
  eyebrow?: string;
  heading: string;
  intro: string;
};

/** Eyebrow and heading on the left, intro on the right from md up (DESIGN.md §7, Section header). */
export function SectionHeader({
  id,
  eyebrow,
  heading,
  intro,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow ? <Eyebrow text={eyebrow} /> : null}
        <h2 id={id} className="heading-2 text-ink">
          {heading}
        </h2>
      </div>
      <p className="max-w-sm body text-ink-muted">{intro}</p>
    </div>
  );
}
