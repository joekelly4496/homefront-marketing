import type { Metadata } from "next";
import localFont from "next/font/local";
import { visiblePosts } from "@/lib/blog";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ContactWidget } from "@/components/ContactWidget";
import { ReplayConsent } from "@/components/ReplayConsent";
import { HideOnLanding } from "@/components/HideOnLanding";
import { JsonLd } from "@/components/JsonLd";
import { siteUrl, absoluteUrl } from "@/lib/site";
import { brand } from "@/lib/content";
import { homeDescription, homeTitle } from "@/lib/home-seo";
import {
  graph,
  organizationSchema,
  websiteSchema,
  softwareApplicationSchema,
} from "@/lib/schema";
import "./globals.css";

// Both files live in src/fonts (SIL Open Font License), so neither a visitor
// nor a build ever asks Google for them.
const display = localFont({
  src: "../fonts/bricolage-grotesque.woff2",
  weight: "200 800",
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: "../fonts/hanken-grotesk.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: homeTitle,
    template: `%s · ${brand.name}`,
  },
  description: homeDescription,
  applicationName: brand.name,
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: absoluteUrl("/"),
    siteName: brand.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Site-wide entity graph: who Afterkey is, what the site is, what the
  // product is and what it costs. Emitted on every page so any single page
  // an answer engine lands on can resolve the entity.
  const siteGraph = graph([
    organizationSchema(),
    websiteSchema(),
    softwareApplicationSchema(),
  ]);

  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased bg-paper text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[6px] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to content
        </a>
        <JsonLd data={siteGraph} />
        <Navigation showBlog={visiblePosts().length > 0} />
        <main id="main">{children}</main>
        {/* Ad landing pages carry their own minimal footer and no
            floating widget: one page, one decision. */}
        <HideOnLanding>
          <Footer showBlog={visiblePosts().length > 0} />
          <ContactWidget />
        </HideOnLanding>
        <ReplayConsent />
      </body>
    </html>
  );
}
