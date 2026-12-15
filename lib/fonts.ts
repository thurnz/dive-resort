import { Manrope, Poppins } from "next/font/google";

/*
 * One typeface per client theme. Both define a CSS variable on <html>; the active theme's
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
