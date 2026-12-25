import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found-page section-wrap">
      <p className="eyebrow">404 / Unpublished draft</p>
      <h1>That story <em>is not here.</em></h1>
      <p>The page may have moved, or it may never have made it into the final edition.</p>
      <nav aria-label="Suggested pages">
        <Link href="/">Return to the homepage ↗</Link>
        <Link href="/work">Browse selected work ↗</Link>
        <Link href="/contact">Start a conversation ↗</Link>
      </nav>
    </main>
  );
}
