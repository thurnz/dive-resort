import Link from "next/link";
import type { Service } from "@/content/types";
import { Media } from "@/components/ui/Media";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: Service;
};

/** Whole card links to its sub page. Image scales on hover; the glass caption stays still. */
export function ServiceCard({ service }: ServiceCardProps) {
  const featured = Boolean(service.featuredTag);

  return (
    <Link
      href={service.href}
      className="group relative isolate flex min-h-130 flex-col justify-end overflow-hidden rounded-3xl elevation-card"
    >
      <Media
        image={service.image}
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        className="absolute inset-0 -z-10 pb-56 transition-transform duration-500 ease-out-expo group-hover:scale-104 motion-reduce:group-hover:scale-100"
      />
      <div className="m-2 flex flex-col gap-2 rounded-2xl border border-line-glass bg-glass-card p-6 backdrop-blur-md">
        <p
          className={cn("caption", featured ? "text-highlight" : "text-accent")}
        >
          {service.featuredTag
            ? `${service.featuredTag} · ${service.price}`
            : service.price}
        </p>
        <h3 className="heading-4 text-glass-ink">{service.title}</h3>
        <p className="body-sm text-glass-muted">{service.description}</p>
        <p className="mt-1 label-strong text-glass-ink transition-colors duration-300 ease-out-expo group-hover:text-accent">
          {service.linkLabel} <span aria-hidden="true">→</span>
        </p>
      </div>
    </Link>
  );
}
