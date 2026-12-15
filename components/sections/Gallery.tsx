import type { GallerySection } from "@/content/types";
import { Media } from "@/components/ui/Media";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";

type GalleryProps = {
  content: GallerySection;
};

/** Mosaic: the first image is large, the rest fill a 2 by 2 grid beside it on desktop. */
export function Gallery({ content }: GalleryProps) {
  return (
    <Section id="gallery" labelledBy="gallery-heading">
      <SectionHeader
        id="gallery-heading"
        eyebrow={content.eyebrow}
        heading={content.heading}
        intro={content.intro}
      />

      <ul className="mt-8 grid grid-cols-2 gap-4 md:mt-12 md:gap-6 lg:grid-cols-4">
        {content.images.map((image, index) => {
          const lead = index === 0;
          return (
            <li
              key={image.kind === "photo" ? image.src : image.description}
              className={cn(lead ? "col-span-2 lg:row-span-2" : "col-span-1")}
            >
              <Media
                image={image}
                sizes={
                  lead
                    ? "(min-width: 1024px) 50vw, 100vw"
                    : "(min-width: 1024px) 25vw, 50vw"
                }
                className={cn(
                  "rounded-2xl",
                  lead
                    ? "aspect-square lg:aspect-auto lg:h-full"
                    : "aspect-4/3",
                )}
              />
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
