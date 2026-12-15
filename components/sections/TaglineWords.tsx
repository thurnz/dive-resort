"use client";

import { useEffect, useRef } from "react";

type TaglineWordsProps = {
  text: string;
};

/**
 * Each word goes from foam-dim to foam as it crosses a line 60% down the viewport.
 * foam-dim is foam at 30% opacity, so the change is animated as opacity only.
 * Reduced motion: every word shows in full foam.
 */
export function TaglineWords({ text }: TaglineWordsProps) {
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
            className="text-foam opacity-30 transition-opacity duration-300 ease-out-expo data-on:opacity-100 motion-reduce:opacity-100"
          >
            {word}
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
