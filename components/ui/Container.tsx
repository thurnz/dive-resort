import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = {
  className?: string;
  children: ReactNode;
};

/** 1280px max width including side padding: 64px desktop, 24px phone (DESIGN.md §4). */
export function Container({ className, children }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-site px-6 md:px-16", className)}>
      {children}
    </div>
  );
}
