import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Manrope } from "next/font/google";
import { Nav } from "@/components/layout/Nav";
import { SkipLink } from "@/components/layout/SkipLink";
import { Footer } from "@/components/sections/Footer";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/metadata";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  // indexing: noindex (AGENTS.md project context). Demo only; no sitemap.
  robots: { index: false, follow: false },
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: site.name,
    type: "website",
    locale: "en_PH",
  },
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>
        <SkipLink label={site.ui.skipLink} />
        <Nav
          name={site.shortName}
          label={site.ui.navLabel}
          links={site.nav}
          primaryAction={site.primaryAction}
          openMenuLabel={site.ui.openMenu}
          closeMenuLabel={site.ui.closeMenu}
        />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer content={site.footer} />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}[data-word]{opacity:1!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
