"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import type { Article } from "@/types/content";
import { TransitionLink } from "@/components/site/TransitionLink";

export function WritingIndex({ posts }: { posts: Article[] }) {
  const categories = useMemo(
    () => [
      "All",
      ...Array.from(new Set(posts.map((post) => post.category))).sort(),
    ],
    [posts],
  );
  const [activeCategory, setActiveCategory] = useState("All");

  const visiblePosts = useMemo(
    () =>
      activeCategory === "All"
        ? posts
        : posts.filter((post) => post.category === activeCategory),
    [activeCategory, posts],
  );

  const featured =
    visiblePosts.find((post) => post.featured) ?? visiblePosts[0];
  const remaining = visiblePosts.filter((post) => post.slug !== featured?.slug);

  return (
    <div className="journal-archive">
      {/* Category rail on warm ivory */}
      <section className="band band--paper band--tight">
        <div className="site-container">
          <div className="studies-toolbar">
            <div
              className="filter-tabs"
              role="group"
              aria-label="Filter journal entries by category"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className="filter-tab"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <p className="studies-toolbar__count">
              {String(visiblePosts.length).padStart(2, "0")}{" "}
              {visiblePosts.length === 1 ? "essay" : "essays"}
            </p>
          </div>
        </div>
      </section>

      {/* Featured essay on deep ink band */}
      {featured ? (
        <section className="band band--ink journal-feature-band">
          <div className="site-container">
            <article className="journal-feature journal-feature--on-dark">
              {featured.coverImage ? (
                <TransitionLink
                  href={`/writing/${featured.slug}`}
                  className="journal-feature__image-link"
                >
                  <div
                    className="editorial-plate journal-feature__plate"
                    data-reveal-plate
                  >
                    <Image
                      src={featured.coverImage}
                      alt={featured.coverAlt}
                      fill
                      priority
                      sizes="(max-width: 1023px) 92vw, 600px"
                    />
                  </div>
                </TransitionLink>
              ) : null}

              <div className="journal-feature__copy" data-reveal-fade>
                <p className="eyebrow eyebrow--on-dark">
                  Lead essay · {featured.category}
                </p>
                <h2>
                  <TransitionLink href={`/writing/${featured.slug}`}>
                    {featured.title}
                  </TransitionLink>
                </h2>
                <p className="editorial-serif journal-feature__standfirst">
                  {featured.standfirst}
                </p>
                <div className="journal-meta journal-meta--on-dark">
                  <span>{featured.readingMinutes} min read</span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.publishedAt}</span>
                </div>
                {featured.status === "sample" ? (
                  <p className="sample-disclosure sample-disclosure--on-dark">
                    Editorial draft for review
                  </p>
                ) : null}
                <TransitionLink
                  href={`/writing/${featured.slug}`}
                  className="cta-primary cta-primary--on-dark"
                >
                  <span>Read the essay</span>
                  <span className="cta-arrow" aria-hidden="true">
                    ↗
                  </span>
                </TransitionLink>
              </div>
            </article>
          </div>
        </section>
      ) : null}

      {/* Remaining essays editorial grid on crisp white */}
      {remaining.length > 0 ? (
        <section className="band band--white journal-grid-band">
          <div className="site-container">
            <div className="studies-band-head" data-reveal-fade>
              <p className="eyebrow">Volume 01 · Essays</p>
              <span className="folio">
                {String(remaining.length).padStart(2, "0")} illustrated entries
              </span>
            </div>

            <div className="journal-card-grid">
              {remaining.map((post, index) => (
                <article
                  className="journal-card"
                  key={post.slug}
                  data-reveal-fade
                >
                  <TransitionLink
                    href={`/writing/${post.slug}`}
                    className="journal-card__link"
                  >
                    {post.coverImage ? (
                      <div className="editorial-plate journal-card__plate">
                        <Image
                          src={post.coverImage}
                          alt={post.coverAlt}
                          fill
                          sizes="(max-width: 767px) 92vw, (max-width: 1199px) 46vw, 420px"
                        />
                      </div>
                    ) : null}
                    <div className="journal-card__meta">
                      <span>
                        {String(index + 1).padStart(2, "0")} · {post.category}
                      </span>
                      <span>{post.readingMinutes} min read</span>
                    </div>
                    <h3 className="journal-card__title">{post.title}</h3>
                    <p className="journal-card__standfirst">
                      {post.standfirst}
                    </p>
                    <div className="journal-card__foot">
                      <span>
                        {post.status === "sample"
                          ? "Editorial draft"
                          : "Published"}
                      </span>
                      <span className="cta-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </div>
                  </TransitionLink>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {!featured ? (
        <section className="band band--paper">
          <div className="site-container">
            <p className="editorial-serif">
              No entries in this category yet. Choose another subject to
              continue reading.
            </p>
          </div>
        </section>
      ) : null}
    </div>
  );
}
