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
    default: `${site.name} — ${site.descriptor}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  referrer: "strict-origin-when-cross-origin",
  openGraph: {
    type: "website",
    title: `${site.name} — ${site.descriptor}`,
    description: site.description,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.descriptor}`,
    description: site.description,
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
