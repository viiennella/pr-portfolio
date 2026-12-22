import Image from "next/image";
import { TransitionLink } from "@/components/site/TransitionLink";
import { ArticleBody } from "@/components/writing/ArticleBody";
import { ArticleMotion } from "@/components/writing/ArticleMotion";
import { ReadingProgress } from "@/components/writing/ReadingProgress";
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
  const isSample = article.status === "sample";
  return (
    <main id="main-content" className="editorial-page article-page">
      <ReadingProgress />
      <header className="article-header">
        <div className="folio-line">
          <span>THE SIGNAL EDITION</span>
          <span>JOURNAL /{article.category}</span>
          <span>{article.readingMinutes} MIN READ</span>
        </div>
        <p className="eyebrow">
          {article.category} / {article.tags.join(" / ")}
        </p>
        <h1>{article.title}</h1>
        <p className="article-standfirst">{article.standfirst}</p>
        <div className="article-byline">
          <span>WORDS / {article.author ?? "[YOUR NAME]"}</span>
          <time dateTime={article.publishedAt}>
            {formatDate(article.publishedAt)}
          </time>
          {article.updatedAt && (
            <span>UPDATED / {formatDate(article.updatedAt)}</span>
          )}
        </div>
        {isSample && (
          <p className="article-sample-banner">
            SAMPLE COPY / IN DEVELOPMENT / NOT YET PUBLISHED
          </p>
        )}
      </header>
      <figure className="article-cover">
        <div className="article-cover__frame">
          <Image
            src={article.coverImage}
            alt={article.coverAlt}
            fill
            priority
            sizes="(max-width: 760px) 100vw,
88vw"
          />
        </div>
      </figure>
      <figcaption>
        IMAGE / [REPLACE WITH PHOTOGRAPHER OR SOURCE CREDIT]
      </figcaption>
      <div className="article-reading-layout">
        <aside className="article-margin-note">
          <span>THE QUESTION</span>
          <p>
            What does this change in the way an organisation should think or
            act?
          </p>
        </aside>
        <div className="article-reading-column">
          {article.content ? (
            <ArticleMotion>
              <ArticleBody blocks={article.content} />
            </ArticleMotion>
          ) : (
            <section
              className="article-outline"
              aria-labelledby="outline-heading"
            >
              <p className="eyebrow">Editorial development note</p>
              <h2 id="outline-heading">Working outline</h2>
              <p>
                This is a sample article concept. The outline below is a
                drafting structure, not a completed published essay.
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
      <p className="article-endmark" aria-label="End of article">
        ■
      </p>
      <footer className="article-next">
        <p className="eyebrow">Continue reading</p>
        {nextArticle ? (
          <TransitionLink
            href={`/writing/${nextArticle.slug}`}
            className="article-next__link"
          >
            <span>Next essay / {nextArticle.category}</span>
            <strong>{nextArticle.title}</strong>
            <i aria-hidden="true"> </i>↗
          </TransitionLink>
        ) : (
          <TransitionLink href="/writing" className="article-next__link">
            <span>Back to the journal</span>
            <strong>All notes and essays</strong>
            <i aria-hidden="true"> </i>↗
          </TransitionLink>
        )}
      </footer>
    </main>
  );
}
