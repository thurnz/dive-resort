import { Barlow, Barlow_Condensed, Manrope, Poppins } from "next/font/google";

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
