import Image from "next/image";
import type { ImageFocus, ImageSlot } from "@/content/types";
import { cn } from "@/lib/utils";
import { ImagePlaceholder } from "./ImagePlaceholder";

type MediaProps = {
  image: ImageSlot;
  /** Sizing and positioning of the frame. The photo always covers the frame. */
  className?: string;
  /** next/image `sizes` for the frame's rendered width. */
  sizes: string;
  /** Only the hero image. */
  priority?: boolean;
};

const focusClasses: Record<ImageFocus, string> = {
  center: "object-center",
  "center-right": "object-center-right",
  top: "object-top",
  bottom: "object-bottom",
  left: "object-left",
  right: "object-right",
};

/** A client photo cropped to its frame, or the neutral placeholder until one arrives. */
export function Media({
  image,
  className,
  sizes,
  priority = false,
}: MediaProps) {
  if (image.kind === "placeholder") {
    return <ImagePlaceholder image={image} className={className} />;
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", focusClasses[image.focus ?? "center"])}
      />
    </div>
  );
}
