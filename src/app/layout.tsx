import type { Metadata, Viewport } from "next";
import { fraunces, inter, newsreader, caveat } from "@/lib/fonts";
import { siteConfig } from "@/data/site";
import { SiteShell } from "@/components/site/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { personJsonLd, professionalServiceJsonLd, websiteJsonLd } from "@/lib/structured-data";
import "./globals.css";
import "./editorial-pages.css";

const baseUrl = new URL(siteConfig.domain);

export const metadata: Metadata = {
  metadataBase: baseUrl,
  title: {
    default: "Tevin Windsor | PR Consultant Sri Lanka",
    template: "%s | Tevin Windsor",
  },
  description: siteConfig.description,
  applicationName: "Tevin Windsor | PR Consultancy",
  verification: {
    ...(siteConfig.searchVerification.google ? { google: siteConfig.searchVerification.google } : {}),
    ...(siteConfig.searchVerification.bing ? { other: { "msvalidate.01": siteConfig.searchVerification.bing } } : {}),
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_LK",
    siteName: "Tevin Windsor",
    title: "Tevin Windsor | PR Consultant Sri Lanka",
    description: siteConfig.description,
    url: "/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Tevin Windsor, independent PR consultant" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tevin Windsor | PR Consultant Sri Lanka",
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F3",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-LK" className={`${fraunces.variable} ${inter.variable} ${newsreader.variable} ${caveat.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <JsonLd data={[personJsonLd, professionalServiceJsonLd, websiteJsonLd]} />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
