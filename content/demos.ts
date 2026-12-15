import type { PlaceholderPageContent } from "./types";

/** Copy for the demo index at / and the 404 for URLs outside any client. */
export const demoIndex = {
  title: "Dive center demos",
  description: "Website demos for dive centers and resorts.",
  eyebrow: "Demos",
  heading: "Dive center website demos",
  intro:
    "Each demo runs on the same components with its own content and theme.",
  openLabel: "Open demo",
  skipLink: "Skip to content",
  notFound: {
    title: "Page not found",
    description: "This page isn't here.",
    eyebrow: "Error 404",
    heading: "This page isn't here",
    body: "Check the address, or pick one of the demos from the list.",
  } satisfies PlaceholderPageContent,
  homeLabel: "See all demos",
};
