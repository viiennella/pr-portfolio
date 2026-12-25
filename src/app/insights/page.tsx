import type { Metadata } from "next";
import Link from "next/link";
import { getVisiblePosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insights on PR & Strategic Communications",
  description: "Editorial perspectives on public relations, reputation, media relations, influence and strategic communications in Sri Lanka.",
  alternates: { canonical: "/insights" },
  openGraph: { locale: "en_LK", siteName: "Tevin Windsor", title: "Insights | Tevin Windsor", description: "Editorial perspectives on public relations, reputation, media relations, influence and strategic communications in Sri Lanka.", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Tevin Windsor / Insights" }] },
};

export default function InsightsPage() {
  const posts = getVisiblePosts().filter((post) => post.status === "published");
  return (
    <main id="main-content" className="insights-page">
      <header className="archive-heading section-wrap">
        <p className="eyebrow">The journal / Ideas in circulation</p>
        <h1>Notes on <em>public life.</em></h1>
        <p>Writing on reputation, influence, media, culture and the choices that change how a story travels.</p>
      </header>
      <section className="insights-list section-wrap" aria-label="Published insights">
        {posts.length ? posts.map((post) => (
          <article key={post.slug} className="insight-row">
            <span className="folio">{post.category} / {post.readingMinutes} MIN</span>
            <div><h2><Link href={`/insights/${post.slug}`}>{post.title}</Link></h2><p>{post.standfirst}</p></div>
            <Link className="text-link" href={`/insights/${post.slug}`}>Read ↗</Link>
          </article>
        )) : (
          <div className="insights-empty">
            <p className="eyebrow">The first edition is being prepared</p>
            <h2>Good thinking deserves careful editing.</h2>
            <p>Draft essays are kept out of the public archive until they are reviewed and approved for publication.</p>
          </div>
        )}
      </section>
    </main>
  );
}
