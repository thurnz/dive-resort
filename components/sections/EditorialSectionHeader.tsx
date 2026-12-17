type EditorialSectionHeaderProps = {
  id: string;
  heading: string;
  intro: string;
};

/** Hairline above, heading left and a short intro right from lg up (Talim DESIGN.md §7, Service column). */
export function EditorialSectionHeader({
  id,
  heading,
  intro,
}: EditorialSectionHeaderProps) {
  return (
    <div className="flex flex-col gap-6 border-t border-hairline pt-12 lg:flex-row lg:items-end lg:justify-between">
      <h2 id={id} className="display-2 text-ink">
        {heading}
      </h2>
      <p className="max-w-105 body text-ink-muted">{intro}</p>
    </div>
  );
}
