import type { Metadata } from "next";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { WritingIndex } from "@/components/writing/WritingIndex";
import { getVisiblePosts } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Journal — PR Essays & Notes",
  description:
    "Read public relations essays and critical notes by Tevin Windsor in Colombo, Sri Lanka on reputation, journalism, leadership, and culture.",
  alternates: { canonical: "/writing" },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: `${site.url}/writing`,
    siteName: site.name,
    title: `Journal — PR Essays & Notes | ${site.name}`,
    description:
      "Read public relations essays and critical notes by Tevin Windsor in Colombo, Sri Lanka on reputation, journalism, leadership, and culture.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name} — Public Relations Journal, ${site.location}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Journal — PR Essays & Notes | ${site.name}`,
    description:
      "Read public relations essays and critical notes by Tevin Windsor in Colombo, Sri Lanka on reputation, journalism, leadership, and culture.",
    images: ["/twitter-image"],
  },
};

export default function WritingPage() {
  const posts = getVisiblePosts().sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );

  return (
    <EditorialReveal immediate className="editorial-page editorial-page--banded">
      <section className="band band--paper band--opening">
        <div className="site-container">
          <header className="page-opening page-opening--flush">
            <div className="folio-line" data-reveal-fade data-reveal-hero>
              <span>{site.name}</span>
              <span>Journal · Vol. 01</span>
              <span>
                {site.city} / {site.year}
              </span>
            </div>
            <p className="eyebrow" data-reveal-fade data-reveal-hero>
              03. Essays &amp; critical notes
            </p>
            <h1 className="page-opening__title">
              <span className="line-mask">
                <span data-reveal-line data-reveal-hero>
                  The <em>Journal.</em>
                </span>
              </span>
            </h1>
            <p className="page-opening__deck" data-reveal-fade data-reveal-hero>
              Notes on reputation, culture, attention, and the stories
              organisations tell about themselves — written from the belief that
              communication is judgement before it is output.
            </p>
          </header>
        </div>
      </section>

      <WritingIndex posts={posts} />
    </EditorialReveal>
  );
}
