import type { Metadata } from "next";
import type { ReactNode } from "react";
import { demoIndex } from "@/content/demos";
import {
  archivo,
  barlow,
  barlowCondensed,
  bricolage,
  cormorant,
  dmSans,
  figtree,
  fraunces,
  manrope,
  outfit,
  poppins,
  sora,
  sourceSans,
} from "@/lib/fonts";
import { siteUrl } from "@/lib/metadata";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: demoIndex.title,
  description: demoIndex.description,
  // indexing: noindex (AGENTS.md project context). Demos only; no sitemap.
  robots: { index: false, follow: false },
};

type RootLayoutProps = {
  children: ReactNode;
};

/** Document shell only. Each client's nav, footer and theme come from app/[client]/layout.tsx. */
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${poppins.variable} ${barlow.variable} ${barlowCondensed.variable} ${dmSans.variable} ${fraunces.variable} ${figtree.variable} ${bricolage.variable} ${cormorant.variable} ${sourceSans.variable} ${sora.variable} ${archivo.variable} ${outfit.variable}`}
      // globals.css smooth scrolls anchor links; this lets Next.js skip it on route changes.
      data-scroll-behavior="smooth"
    >
      <body>
        {children}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}[data-word]{opacity:1!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
