import type { ImageSlot, PlaceholderTone } from "@/content/types";
import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  image: ImageSlot;
  className?: string;
};

const tones: Record<PlaceholderTone, string> = {
  reef: "bg-reef",
  "1": "bg-placeholder-1",
  "2": "bg-placeholder-2",
  "3": "bg-placeholder-3",
};

/**
 * Neutral block standing in for a photo (DESIGN.md §2, "Image placeholders").
 * TODO(asset): replace each placeholder with a client photo via next/image (alt, sizes, fill).
 */
export function ImagePlaceholder({ image, className }: ImagePlaceholderProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex items-center justify-center p-6",
        tones[image.tone],
        className,
      )}
    >
      <span className="text-center caption text-placeholder-label">
        {image.description}
      </span>
    </div>
  );
}
