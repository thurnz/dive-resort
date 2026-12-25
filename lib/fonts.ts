import {
  Archivo,
  Barlow,
  Barlow_Condensed,
  Bricolage_Grotesque,
  Cormorant_Garamond,
  DM_Sans,
  Figtree,
  Fraunces,
  Manrope,
  Outfit,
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

/** Talim Point display face (headlines, big numbers, quotes and the wordmark). 600 is for the wordmark only. */
export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
  variable: "--font-cormorant",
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

/** Malapascua Exotic: one family for everything. 700 is for display styles only. */
export const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-archivo",
});

/** Cebu Seaview: one family for everything. */
export const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-outfit",
});
