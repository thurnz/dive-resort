import Link from "next/link";
import type { Service } from "@/content/types";
import { Media } from "@/components/ui/Media";

type EditorialServiceColumnProps = {
  service: Service;
};

/** Whole column links to the sub page; the photo scales to 1.04 on hover. */
export function EditorialServiceColumn({
  service,
}: EditorialServiceColumnProps) {
  return (
    <Link
      href={service.href}
      className="group relative isolate flex min-h-170 flex-col justify-end overflow-hidden rounded bg-media-fallback p-10"
    >
      <Media
        image={service.image}
        sizes="(min-width: 1280px) 400px, 100vw"
        className="absolute inset-0 -z-20 transition-transform duration-500 ease-out-expo group-hover:scale-104 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-scrim-card"
      />

      <h3 className="display-3 text-media-ink">{service.title}</h3>
      <p className="mt-4 body text-media-muted">{service.description}</p>
      <div className="mt-6 flex items-center justify-between gap-4 border-t border-line-photo pt-4 label-strong text-media-ink">
        <span>{service.price}</span>
        <span className="transition-colors duration-300 ease-out-expo group-hover:text-media-accent">
          {service.linkLabel} <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
