import Link from "next/link";
import type { Service } from "@/content/types";
import { Media } from "@/components/ui/Media";

type EditorialServiceColumnProps = {
  service: Service;
};

/**
 * Whole column links to the sub page. Hover or keyboard focus: the photo scales to 1.04, the overlay
 * lifts off the top of the photo (the text area stays as dark as at rest) and the arrow nudges 4px.
 * Press: the column scales to 0.98.
 */
export function EditorialServiceColumn({
  service,
}: EditorialServiceColumnProps) {
  return (
    <Link
      href={service.href}
      className="group relative isolate flex min-h-170 flex-col justify-end overflow-hidden rounded-media bg-media-fallback p-10 elevation-card transition-transform duration-160 ease-out-expo active:scale-98 active:duration-100"
    >
      <Media
        image={service.image}
        sizes="(min-width: 1280px) 400px, 100vw"
        className="absolute inset-0 -z-20 transition-transform duration-500 ease-out-expo group-hover:scale-104 group-focus-visible:scale-104 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"
      />
      {/* Flat overlay at rest; on hover or focus it crossfades to the gradient below, brightening the top of the photo. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-scrim-card transition-opacity duration-500 ease-out-expo group-hover:opacity-0 group-focus-visible:opacity-0"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-scrim-card from-45% to-transparent to-80% opacity-0 transition-opacity duration-500 ease-out-expo group-hover:opacity-100 group-focus-visible:opacity-100"
      />

      <h3 className="display-3 text-media-ink">{service.title}</h3>
      <p className="mt-4 body text-media-muted">{service.description}</p>
      <div className="mt-6 flex items-center justify-between gap-4 border-t border-line-photo pt-4 label-strong text-media-ink">
        <span>{service.price}</span>
        <span className="transition-colors duration-300 ease-out-expo group-hover:text-media-accent group-focus-visible:text-media-accent">
          {service.linkLabel}{" "}
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-200 ease-out-expo group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:group-hover:translate-x-0 motion-reduce:group-focus-visible:translate-x-0"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
