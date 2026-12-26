import Image from "next/image";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { TransitionLink } from "@/components/site/TransitionLink";
import { ArticleBody } from "@/components/writing/ArticleBody";
import { ArticleMotion } from "@/components/writing/ArticleMotion";
import { ReadingProgress } from "@/components/writing/ReadingProgress";
import { site } from "@/lib/site";
import type { Article } from "@/types/content";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export function ArticlePage({
  article,
  nextArticle,
}: {
  article: Article;
  nextArticle?: Article;
}) {
  const hasBody = Boolean(article.content?.length);

  return (
    <EditorialReveal immediate className="editorial-page editorial-page--banded">
      <ReadingProgress />

      {/* Crisp white article opening */}
      <section className="band band--white band--opening">
        <div className="site-container">
          <header className="article-header">
            <div className="folio-line" data-reveal-fade data-reveal-hero>
              <TransitionLink href="/writing" className="parent-back-link">
                ← The Journal
              </TransitionLink>
              <span>Journal · {article.category}</span>
              <span>{article.readingMinutes} min read</span>
            </div>
            <p className="eyebrow" data-reveal-fade data-reveal-hero>
              {article.category} · {article.tags.join(" · ")}
            </p>
            <h1>
              <span className="line-mask">
                <span data-reveal-line data-reveal-hero>
                  {article.title}
                </span>
              </span>
            </h1>
            <p className="article-standfirst" data-reveal-fade data-reveal-hero>
              {article.standfirst}
            </p>
            <div className="article-byline" data-reveal-fade data-reveal-hero>
              <span>Words · {article.author ?? site.name}</span>
              <time dateTime={article.publishedAt}>
                {formatDate(article.publishedAt)}
              </time>
              {article.updatedAt ? (
                <span>Updated · {formatDate(article.updatedAt)}</span>
              ) : null}
            </div>
            {article.status === "sample" ? (
              <p className="article-sample-banner" data-reveal-fade data-reveal-hero>
                {hasBody
                  ? "Editorial draft — pending final review"
                  : "Working outline — full essay forthcoming"}
              </p>
            ) : null}
          </header>
        </div>
      </section>

      {/* Warm ivory cover plate + reading column */}
      <section className="band band--paper article-body-band">
        <div className="site-container">
          {article.coverImage ? (
            <figure className="article-cover">
              <div
                className="editorial-plate article-cover__frame"
                data-reveal-plate
                data-reveal-hero
              >
                <Image
                  src={article.coverImage}
                  alt={article.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 767px) 92vw, 900px"
                />
              </div>
              <figcaption data-reveal-fade data-reveal-hero>
                FIG. 01 · {article.coverAlt}
              </figcaption>
            </figure>
          ) : null}

          <div className="article-reading-layout">
            <aside className="article-margin-note">
              <TransitionLink
                href="/writing#journal-carousel"
                className="dossier-rail__back"
              >
                ← All essays
              </TransitionLink>
              <span>The question</span>
              <p>
                What does this change in the way an organisation should think or
                act?
              </p>
            </aside>

            <div>
              {article.content ? (
                <ArticleMotion>
                  <ArticleBody blocks={article.content} />
                </ArticleMotion>
              ) : (
                <section
                  className="article-outline"
                  aria-labelledby="outline-heading"
                >
                  <p className="eyebrow">Working outline</p>
                  <h2 id="outline-heading">Proposed essay structure</h2>
                  <p>
                    This entry is an honest drafting outline rather than a
                    finished published essay.
                  </p>
                  <ol>
                    {article.outline.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                </section>
              )}
            </div>
          </div>

          <p className="article-endmark" aria-label="End of entry">
            {site.monogram}
          </p>
        </div>
      </section>

      {/* High-contrast deep-ink continue reading footer */}
      <section className="band band--ink band--tight">
        <div className="site-container">
          <footer className="article-next article-next--on-dark article-next--split">
            <div>
              <p className="eyebrow eyebrow--on-dark">Journal index</p>
              <TransitionLink
                href="/writing#journal-carousel"
                className="text-link text-link--on-dark dossier-next__index-link"
              >
                <span>← All Journal entries</span>
              </TransitionLink>
            </div>
            {nextArticle ? (
              <TransitionLink
                href={`/writing/${nextArticle.slug}`}
                className="article-next__link article-next__link--on-dark"
              >
                <span>Next entry · {nextArticle.category}</span>
                <strong>{nextArticle.title}</strong>
                <span className="cta-arrow" aria-hidden="true">
                  ↗
                </span>
              </TransitionLink>
            ) : null}
          </footer>
        </div>
      </section>
    </EditorialReveal>
  );
}
