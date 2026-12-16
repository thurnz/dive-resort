import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ContainerSize = "default" | "editorial";

type ContainerProps = {
  size?: ContainerSize;
  className?: string;
  children: ReactNode;
};

const sizes: Record<ContainerSize, string> = {
  /* 1280px including side padding: 64px desktop, 24px phone. */
  default: "max-w-site px-6 md:px-16",
  /* Editorial layout (Talim Point, DESIGN.md §4): 1344px including 48px side padding, 24px phone. */
  editorial: "max-w-editorial px-6 md:px-12",
};

export function Container({
  size = "default",
  className,
  children,
}: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full", sizes[size], className)}>
      {children}
    </div>
  );
}
