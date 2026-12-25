import type { Metadata, Viewport } from "next";
import { blackletter, dmSans, newsreader, bodoni } from "@/lib/fonts";
import { site } from "@/lib/site";
import "./globals.css";

import { JsonLd } from "@/components/seo/JsonLd";
import { personJsonLd, professionalServiceJsonLd } from "@/lib/structured-data";

import { SiteShell } from "@/components/site/SiteShell";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { InlineScript } from "@/components/inline-script";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.descriptor}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: "The Signal Edition",
  referrer: "strict-origin-when-cross-origin",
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
  const seen = sessionStorage.getItem("signal:preloaded") === "1";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (seen || reduced) document.documentElement.classList.add("skip-preloader");
  } catch (_) {
  document.documentElement.classList.add("skip-preloader");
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
          <JsonLd data={[personJsonLd, professionalServiceJsonLd]} />
          {children}
        </SiteShell>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
