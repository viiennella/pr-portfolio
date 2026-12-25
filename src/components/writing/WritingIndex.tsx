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
    <div>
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

      {featured ? (
        <article className="journal-feature">
          {featured.coverImage ? (
            <TransitionLink
              href={`/writing/${featured.slug}`}
              className="journal-feature__image-link"
            >
              <div className="editorial-plate journal-feature__plate">
                <Image
                  src={featured.coverImage}
                  alt={featured.coverAlt}
                  fill
                  sizes="(max-width: 1023px) 92vw, 560px"
                />
              </div>
            </TransitionLink>
          ) : null}

          <div className="journal-feature__copy">
            <p className="eyebrow">
              {featured.content?.length ? "Featured essay" : "Featured outline"} / {featured.category}
            </p>
            <h2>
              <TransitionLink href={`/writing/${featured.slug}`}>
                {featured.title}
              </TransitionLink>
            </h2>
            <p className="editorial-serif">{featured.standfirst}</p>
            <div className="journal-meta">
              {featured.readingMinutes} min read · {featured.publishedAt}
            </div>
            {featured.status === "sample" ? (
              <p className="sample-disclosure">
                {featured.content?.length
                  ? "Essay draft / in development"
                  : "Working outline"}
              </p>
            ) : null}
            <TransitionLink
              href={`/writing/${featured.slug}`}
              className="text-link"
            >
              <span>
                {featured.content?.length ? "Read the essay" : "Open outline"}
              </span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </TransitionLink>
          </div>
        </article>
      ) : null}

      <div className="journal-list-heading">
        <span>The Notebook</span>
        <span>{String(remaining.length).padStart(2, "0")} outlines &amp; notes</span>
      </div>

      <div>
        {remaining.map((post, index) => (
          <TransitionLink
            href={`/writing/${post.slug}`}
            className="journal-row"
            key={post.slug}
            aria-label={`Read ${post.title}`}
          >
            <span className="journal-row__number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="journal-row__copy">
              <p className="folio">
                {post.category} · {post.readingMinutes} min read
              </p>
              <h3>{post.title}</h3>
              <p className="journal-row__standfirst">{post.standfirst}</p>
            </div>
            <span className="journal-row__kind">
              {post.content?.length ? "Essay" : "Working outline"}
            </span>
            <span className="journal-row__arrow cta-arrow" aria-hidden="true">
              ↗
            </span>
          </TransitionLink>
        ))}

        {!featured ? (
          <p className="editorial-serif" style={{ paddingBlock: "40px" }}>
            No entries in this category yet. Choose another subject to continue
            reading.
          </p>
        ) : null}
      </div>
    </div>
  );
}
