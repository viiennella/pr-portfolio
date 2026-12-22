import type { Metadata, Viewport } from "next";
import { blackletter, dmSans, newsreader } from "@/lib/fonts";
import { site } from "@/lib/site";
import "./globals.css";
import "./editorial.css";

import { SiteShell } from "@/components/site/SiteShell";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.descriptor}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: "The Signal Edition",
  referrer: "strict-origin-when-cross-origin",
};
export const viewport: Viewport = {
  themeColor: "#F3EDE3",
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
      className={`${blackletter.variable} ${newsreader.variable} ${dmSans.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderBootstrap }} />
      </head>
      <body className="paper-grain">
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
