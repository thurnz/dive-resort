import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClientShellProvider } from "@/components/layout/ClientShell";
import { Nav } from "@/components/layout/Nav";
import { SkipLink } from "@/components/layout/SkipLink";
import { Footer } from "@/components/sections/Footer";
import { clientSlugs, getClient } from "@/content/clients";

export function generateStaticParams() {
  return clientSlugs.map((client) => ({ client }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[client]">): Promise<Metadata> {
  const site = getClient((await params).client);
  if (!site) return {};
  return {
    title: { default: site.title, template: `%s · ${site.name}` },
    description: site.description,
    openGraph: {
      title: site.title,
      description: site.description,
      siteName: site.name,
      type: "website",
      locale: site.locale,
    },
  };
}

/** One client's chrome and theme. data-theme switches the color and font tokens (app/themes). */
export default async function ClientLayout({
  children,
  params,
}: LayoutProps<"/[client]">) {
  const site = getClient((await params).client);
  if (!site) notFound();

  const homeHref = `/${site.slug}`;

  return (
    <div data-theme={site.slug}>
      <SkipLink label={site.ui.skipLink} />
      <Nav
        name={site.shortName}
        homeHref={homeHref}
        logo={site.logo}
        label={site.ui.navLabel}
        links={site.nav}
        primaryAction={site.primaryAction}
        openMenuLabel={site.ui.openMenu}
        closeMenuLabel={site.ui.closeMenu}
      />
      <main id="main" tabIndex={-1} className="outline-none">
        <ClientShellProvider
          value={{
            homeHref,
            homeLabel: site.ui.homeLink,
            primaryAction: site.primaryAction,
            notFound: site.ui.notFound,
          }}
        >
          {children}
        </ClientShellProvider>
      </main>
      <Footer content={site.footer} />
    </div>
  );
}
