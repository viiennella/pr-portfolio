import type { Metadata } from "next";
import { WritingIndex } from "@/components/writing/WritingIndex";
import { getVisiblePosts } from "@/lib/content";
export const metadata: Metadata = {
  title: "The Journal",
  description:
    "Notes on public life, reputation, culture, attention and the stories organisations tell about themselves.",
  alternates: { canonical: "/writing" },
  openGraph: {
    title: "The Journal / [YOUR NAME]",
    description:
      "Communication is a form of judgement before it is a form of output.",
    images: [
      {
        url: "/images/og/writing.jpg",
        width: 1200,
        height: 630,
        alt: "The Signal Edition journal",
      },
    ],
  },
};
export default function WritingPage() {
  const posts = getVisiblePosts().sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  return (
    <main id="main-content" className="editorial-page writing-page">
      <header className="writing-heading">
        <div className="folio-line">
          <span>THE SIGNAL EDITION</span>
          <span>JOURNAL / VOL. 01</span>
          <span>[CITY] / [YEAR]</span>
        </div>
        <p className="eyebrow">
          Notes on public life / essays and observations
        </p>
        <h1>
          The <em>Journal.</em>
        </h1>
        <p className="writing-heading__standfirst">
          Notes on reputation, culture, attention and the stories organisations
          tell about themselves. Written from the belief that communication is a
          form of judgement before it is a form of output.
        </p>
      </header>
      {process.env.NODE_ENV !== "production" &&
        posts.some((post) => post.status === "sample") && (
          <p className="writing-preview-note" role="note">
            Local preview: sample essays are visible for design and content
            development. They are not included in production until approved and
            marked published.
          </p>
        )}
      <WritingIndex posts={posts} />
    </main>
  );
}
