"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type TaglineWordsProps = {
  text: string;
  /** Opacity of words not revealed yet. */
  dimClassName?: string;
};

/**
 * Each word goes from dim (30% by default) to full ink as it crosses a line 60% down the viewport.
 * The change is animated as opacity only.
 * Reduced motion: every word shows in full ink.
 */
export function TaglineWords({
  text,
  dimClassName = "opacity-30",
}: TaglineWordsProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-on", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -40% 0px" },
    );
    container
      .querySelectorAll("[data-word]")
      .forEach((word) => observer.observe(word));
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");

  return (
    <span ref={ref}>
      {words.map((word, index) => (
        <span key={index}>
          <span
            data-word=""
            className={cn(
              "text-ink transition-opacity duration-300 ease-out-expo data-on:opacity-100 motion-reduce:opacity-100",
              dimClassName,
            )}
          >
            {word}
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
