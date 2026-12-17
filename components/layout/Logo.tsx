import Image from "next/image";
import Link from "next/link";
import { WavesIcon } from "@phosphor-icons/react/ssr";
import type { SiteContent } from "@/content/types";
import { cn } from "@/lib/utils";

type LogoProps = {
  name: string;
  href: string;
  /** Client logo file; without one the waves mark is shown. */
  image?: SiteContent["logo"];
  /** Text color of the name; defaults to ink. */
  className?: string;
  /** Extra classes for a wide logo's link, such as a plate behind it. */
  wordmarkClassName?: string;
};

export function Logo({
  name,
  href,
  image,
  className,
  wordmarkClassName,
}: LogoProps) {
  // A wide logo that already spells the name stands alone; its alt text names the link.
  if (image?.wordmark) {
    return (
      <Link
        href={href}
        className={cn("inline-flex min-h-11 items-center", wordmarkClassName)}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.wordmark.width}
          height={image.wordmark.height}
          className="h-11 w-auto"
        />
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 font-logo body-strong whitespace-nowrap text-ink",
        className,
      )}
    >
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={32}
          height={32}
          className="size-8 rounded-full"
        />
      ) : (
        <WavesIcon size={20} className="text-accent" aria-hidden="true" />
      )}
      {name}
    </Link>
  );
}
