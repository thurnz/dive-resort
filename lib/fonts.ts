import {
  Barlow,
  Barlow_Condensed,
  Bricolage_Grotesque,
  DM_Sans,
  Figtree,
  Fraunces,
  Manrope,
  Poppins,
  Sora,
  Source_Sans_3,
} from "next/font/google";

/*
 * One body typeface per client theme, plus an optional display face. Each defines a CSS variable on <html>; the active theme's
 * --font-sans picks one (app/globals.css, app/themes/*.css). Only the weights each DESIGN.md uses.
 */
export const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-manrope",
});

export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-poppins",
});

export const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-barlow",
});

/** Pirate Divers display face (headings and stats). */
export const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  variable: "--font-barlow-condensed",
});

export const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-dm-sans",
});

/** CoCo View display face (headings, stats and the nav wordmark). */
export const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  variable: "--font-fraunces",
});

export const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-figtree",
});

/** Tropical Divers display face (headings and stats). */
export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  variable: "--font-bricolage",
});

export const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-source-sans",
});

/** Wall to Wall display face (headings, stats and the nav wordmark). */
export const sora = Sora({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  variable: "--font-sora",
});
