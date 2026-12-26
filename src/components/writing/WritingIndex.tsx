"use client";
import { useMemo } from "react";
import Image from "next/image";
import type { Article } from "@/types/content";
import { useEditorialTabTransition } from "@/components/motion/useEditorialTabTransition";
import { EditorialTabRail } from "@/components/site/EditorialTabRail";
import { TransitionLink } from "@/components/site/TransitionLink";
import { JournalCarousel } from "@/components/writing/JournalCarousel";

export function WritingIndex({ posts }: { posts: Article[] }) {
  const categories = useMemo(
    () => [
      "All",
      ...Array.from(new Set(posts.map((post) => post.category))).sort(),
    ],
    [posts],
  );

  const { activeKey, displayedKey, panelRef, selectTab } =
    useEditorialTabTransition({
      items: categories,
      initialKey: "All",
    });

  // Archive carousel excludes the global featured essay so it stays balanced across every filter
  const archiveFeatured = useMemo(
    () => posts.find((post) => post.featured) ?? posts[0],
    [posts],
  );
  const carouselPosts = useMemo(
    () => posts.filter((post) => post.slug !== archiveFeatured?.slug),
    [posts, archiveFeatured],
  );

  const visiblePosts = useMemo(
    () =>
      displayedKey === "All"
        ? posts
        : posts.filter((post) => post.category === displayedKey),
    [displayedKey, posts],
  );

  const featured =
    visiblePosts.find((post) => post.featured) ?? visiblePosts[0];
  const remaining = visiblePosts.filter((post) => post.slug !== featured?.slug);

  const activeTabIndex = Math.max(0, categories.indexOf(activeKey));
  const activeCount =
    activeKey === "All"
      ? posts.length
      : posts.filter((post) => post.category === activeKey).length;

  return (
    <div className="journal-archive">
      {/* Category rail on warm ivory */}
      <section className="band band--paper band--tight">
        <div className="site-container">
          <div className="studies-toolbar">
            <EditorialTabRail
              items={categories}
              activeKey={activeKey}
              onSelect={selectTab}
              label="Filter journal entries by category"
              panelId="journal-tabpanel"
              idPrefix="journal"
            />
            <p className="studies-toolbar__count" aria-live="polite">
              {String(activeCount).padStart(2, "0")}{" "}
              {activeCount === 1 ? "essay" : "essays"}
            </p>
          </div>
        </div>
      </section>

      <div
        ref={panelRef}
        id="journal-tabpanel"
        role="tabpanel"
        aria-labelledby={`journal-tab-${activeTabIndex}`}
        className="journal-tabpanel"
      >
        {/* Featured essay on deep ink band */}
        {featured ? (
          <section className="band band--ink journal-feature-band" data-tab-section>
            <div className="site-container">
              <article className="journal-feature journal-feature--on-dark">
                {featured.coverImage ? (
                  <TransitionLink
                    href={`/writing/${featured.slug}`}
                    className="journal-feature__image-link"
                  >
                    <div
                      className="editorial-plate journal-feature__plate"
                      data-tab-image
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

                <div className="journal-feature__copy">
                  <p className="eyebrow eyebrow--on-dark" data-tab-type>
                    Lead essay · {featured.category}
                  </p>
                  <h2 data-tab-type>
                    <TransitionLink href={`/writing/${featured.slug}`}>
                      {featured.title}
                    </TransitionLink>
                  </h2>
                  <p
                    className="editorial-serif journal-feature__standfirst"
                    data-tab-type
                  >
                    {featured.standfirst}
                  </p>
                  <div
                    className="journal-meta journal-meta--on-dark"
                    data-tab-type
                  >
                    <span>{featured.readingMinutes} min read</span>
                    <span aria-hidden="true">·</span>
                    <span>{featured.publishedAt}</span>
                  </div>
                  {featured.status === "sample" ? (
                    <p
                      className="sample-disclosure sample-disclosure--on-dark"
                      data-tab-type
                    >
                      Editorial draft for review
                    </p>
                  ) : null}
                  <div data-tab-type>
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
                </div>
              </article>
            </div>
          </section>
        ) : null}

        {/* Large immersive CircularCarousel immediately after featured essay on crisp white */}
        <JournalCarousel posts={carouselPosts} />

        {/* Remaining essays editorial grid on warm ivory */}
        {remaining.length > 0 ? (
          <section className="band band--paper journal-grid-band" data-tab-section>
            <div className="site-container">
              <div className="studies-band-head" data-tab-type>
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
                    data-tab-card
                  >
                    <TransitionLink
                      href={`/writing/${post.slug}`}
                      className="journal-card__link"
                    >
                      {post.coverImage ? (
                        <div
                          className="editorial-plate journal-card__plate"
                          data-tab-image
                        >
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
          <section className="band band--paper" data-tab-section>
            <div className="site-container">
              <p className="editorial-serif" data-tab-type>
                No entries in this category yet. Choose another subject to
                continue reading.
              </p>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
