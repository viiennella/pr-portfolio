import type { Metadata, Viewport } from "next";
import { blackletter, bodoni, dmSans, newsreader } from "@/lib/fonts";
import { site } from "@/lib/site";
import "./globals.css";

import { JsonLd } from "@/components/seo/JsonLd";
import { personJsonLd, portfolioWebsiteJsonLd } from "@/lib/structured-data";
import { SiteShell } from "@/components/site/SiteShell";
import { InlineScript } from "@/components/inline-script";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Public Relations & Strategic Communications`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  referrer: "strict-origin-when-cross-origin",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "h4mIkjlTXNBi1to4re8sz9ncDk_EQriIyln-DwqANK8",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: site.url,
    title: `${site.name} — Public Relations & Strategic Communications`,
    description: site.description,
    siteName: site.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name} — Public Relations Portfolio, ${site.location}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Public Relations & Strategic Communications`,
    description: site.description,
    images: ["/twitter-image"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f0e9",
  colorScheme: "light",
};

const preloaderBootstrap = `
  document.documentElement.classList.add("js");
  try {
    const seen = sessionStorage.getItem("tw:preloaded") === "1";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      document.documentElement.classList.add("skip-preloader");
      document.documentElement.dataset.entryComplete = "true";
    }
  } catch (_) {
    document.documentElement.classList.add("skip-preloader");
    document.documentElement.dataset.entryComplete = "true";
  }
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${blackletter.variable} ${newsreader.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={preloaderBootstrap} />
      </head>
      <body className="paper-grain">
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SiteShell>
          <JsonLd data={[personJsonLd, portfolioWebsiteJsonLd]} />
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
