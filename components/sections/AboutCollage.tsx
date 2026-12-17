import type { EditorialAboutSection } from "@/content/types";
import { Media } from "@/components/ui/Media";
import { cn } from "@/lib/utils";

type AboutCollageProps = Pick<
  EditorialAboutSection,
  "mainImage" | "detailImage" | "badge"
> & {
  className?: string;
};

/**
 * Main photo top right (80% wide), detail photo bottom left (44% wide) overlapping it with a
 * trench border, and the "Est." badge on the main photo's left edge. Phones keep the overlap at a smaller height.
 */
export function AboutCollage({
  mainImage,
  detailImage,
  badge,
  className,
}: AboutCollageProps) {
  return (
    <div className={cn("relative min-h-105 md:min-h-160", className)}>
      <div className="absolute top-0 right-0 w-4/5">
        <Media
          image={mainImage}
          sizes="(min-width: 1024px) 540px, 80vw"
          className="h-72 rounded-media md:h-130"
        />
        <p className="absolute top-6 -left-12 flex size-24 flex-col items-center justify-center rounded-full border border-accent bg-glass-badge text-center backdrop-blur-sm md:top-12 md:-left-24 md:size-32">
          <span className="overline-label text-accent">{badge.label}</span>
          {/* TODO(design): display-4 at 36px is too wide for the 96px phone badge; display-3's phone size is used there. */}
          <span className="display-3 text-ink md:display-4">{badge.value}</span>
        </p>
      </div>
      <Media
        image={detailImage}
        sizes="(min-width: 1024px) 300px, 44vw"
        className="absolute bottom-0 left-0 h-48 w-11/25 rounded-media border-8 border-band md:h-80"
      />
    </div>
  );
}
