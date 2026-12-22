import Link from "next/link";
export default function NotFound() {
  return (
    <article className="lost-page" aria-labelledby="lost-title">
      <div className="site-container lost-page__inner">
        <p className="eyebrow">404 / Lost the narrative</p>
        <p className="lost-page__folio">THE SIGNAL EDITION / PAGE NOT FOUND</p>
        <h1 className="display-blackletter" id="lost-title">
          LOST.
        </h1>
        <div className="lost-page__copy">
          <h2>This page has left the conversation.</h2>
          <p>
            The rest of the story is still here. Return to the front page or
            open the contents.
          </p>
          <nav className="lost-page__links" aria-label="Recovery links">
            <Link href="/">
              Return to the front page <span aria-hidden="true"> </span>
            </Link>
            ↗
            <Link href="/concepts">
              Open the concepts index <span aria-hidden="true"> </span>
            </Link>
            ↗
            <Link href="/writing">
              Read the journal <span aria-hidden="true"> </span>
            </Link>
            ↗
            <Link href="/contact">
              Get in touch <span aria-hidden="true"> </span>
            </Link>
            ↗
          </nav>
        </div>
        <p className="lost-page__signature">[YOUR NAME] / [CITY]</p>
      </div>
    </article>
  );
}
