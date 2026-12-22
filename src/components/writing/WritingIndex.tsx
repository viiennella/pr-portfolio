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
    <div className="writing-index">
      <div
        className="writing-filters"
        role="group"
        aria-label="Filter essays by category"
      >
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className="writing-filter"
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      {featured && (
        <article className="journal-feature">
          <TransitionLink
            href={`/writing/${featured.slug}`}
            className="journal-feature__image-link"
          >
            <div className="journal-feature__image">
              <Image
                src={featured.coverImage}
                alt={featured.coverAlt}
                fill
                sizes="(max-width: 760px) 100vw,
57vw"
              />
            </div>
          </TransitionLink>
          <div className="journal-feature__copy">
            <p className="eyebrow">Featured essay / {featured.category}</p>
            <h2>
              <TransitionLink href={`/writing/${featured.slug}`}>
                {featured.title}
              </TransitionLink>
            </h2>
            <p>{featured.standfirst}</p>
            <div className="journal-meta">
              {featured.readingMinutes} MIN READ <span> / </span>
              {featured.publishedAt}
            </div>
            {featured.status === "sample" && (
              <p className="sample-disclosure">
                Sample editorial copy / not yet published
              </p>
            )}
            <TransitionLink
              href={`/writing/${featured.slug}`}
              className="text-link"
            >
              Read the essay <span aria-hidden="true"> </span>
            </TransitionLink>
            ↗
          </div>
        </article>
      )}
      <div className="journal-list-heading">
        <span>THE NOTEBOOK</span>
        <span>{String(visiblePosts.length).padStart(2, "0")} ENTRIES</span>
      </div>
      <div className="journal-list">
        {remaining.map((post, index) => (
          <article className="journal-row" key={post.slug}>
            <span className="journal-row__number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="journal-row__copy">
              <p className="journal-row__category">
                {post.category} / {post.readingMinutes} min read
              </p>
              <h3>
                <TransitionLink href={`/writing/${post.slug}`}>
                  {post.title}
                </TransitionLink>
              </h3>
              <p>{post.standfirst}</p>
              {post.status === "sample" && (
                <span className="sample-disclosure">
                  Sample / in development
                </span>
              )}
            </div>
            <div className="journal-row__image">
              <Image
                src={post.coverImage}
                alt={post.coverAlt}
                fill
                sizes="(max-width: 800px) 25vw, 180px"
              />
            </div>
            <TransitionLink
              href={`/writing/${post.slug}`}
              className="journal-row__arrow"
              aria-label={`Read $
{post.title}`}
            >
              {" "}
            </TransitionLink>
            ↗
          </article>
        ))}
        {!featured && (
          <p className="journal-empty">
            No essays in this category yet. Choose another subject to keep
            reading.
          </p>
        )}
      </div>
    </div>
  );
}
