"use client";

import { useEffect, useRef } from "react";

type TaglineWordsProps = {
  text: string;
};

/**
 * Each word goes from 30% to full ink as it crosses a line 60% down the viewport.
 * The change is animated as opacity only.
 * Reduced motion: every word shows in full ink.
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
            className="text-ink opacity-30 transition-opacity duration-300 ease-out-expo data-on:opacity-100 motion-reduce:opacity-100"
          >
            {word}
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
