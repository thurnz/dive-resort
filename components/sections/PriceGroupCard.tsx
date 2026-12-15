import { CheckIcon } from "@phosphor-icons/react/ssr";
import type { PriceGroup } from "@/content/types";

type PriceGroupCardProps = {
  group: PriceGroup;
  includesLabel: string;
};

export function PriceGroupCard({ group, includesLabel }: PriceGroupCardProps) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-line-subtle bg-card p-8 elevation-card">
      <h3 className="heading-6 text-ink">{group.title}</h3>
      <p className="mt-1 body-sm text-ink-muted">{group.audience}</p>

      <dl className="mt-6 flex flex-col">
        {group.rows.map((row) => (
          <div
            key={row.label}
            className="flex items-start justify-between gap-4 border-t border-line-subtle py-4"
          >
            <dt className="flex flex-col gap-1">
              <span className="body-strong text-ink">{row.label}</span>
              {row.detail ? (
                <span className="body-sm text-ink-muted">{row.detail}</span>
              ) : null}
            </dt>
            <dd className="flex shrink-0 flex-col items-end gap-1">
              <span className="heading-6 text-ink tabular-nums">
                {row.price}
              </span>
              {row.note ? (
                <span className="caption text-accent">{row.note}</span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-auto rounded-2xl bg-band p-6">
        <p className="label-strong text-ink">{includesLabel}</p>
        <ul className="mt-3 flex flex-col gap-2">
          {group.includes.map((item) => (
            <li key={item} className="flex gap-2 body-sm text-ink-muted">
              <CheckIcon
                size={16}
                weight="bold"
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-accent"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
