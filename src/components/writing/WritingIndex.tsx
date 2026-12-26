"use client";
import { useCallback, useMemo, useState } from "react";
import Image from "next/image";
import type { Article } from "@/types/content";
import { useRouteTransition } from "@/components/motion/RouteTransitionProvider";
import { TransitionLink } from "@/components/site/TransitionLink";
import CircularCarousel, {
  type CircularCarouselItem,
} from "@/components/writing/CircularCarousel";

export function WritingIndex({ posts }: { posts: Article[] }) {
  const { navigate } = useRouteTransition();
  const [activeIndex, setActiveIndex] = useState(0);

  // Every article that was reachable via the tabs appears as a card in the carousel.
  const carouselItems = useMemo<CircularCarouselItem[]>(
    () =>
      posts.map((post) => ({
        src: post.coverImage ?? "",
        alt: post.coverAlt,
        title: post.title,
        subtitle: post.category,
      })),
    [posts],
  );

  const handleItemClick = useCallback(
    (_item: CircularCarouselItem, index: number) => {
      const target = posts[index];
      if (!target) return;
      if (index === activeIndex) {
        navigate(`/writing/${target.slug}`);
      } else {
        setActiveIndex(index);
      }
    },
    [activeIndex, navigate, posts],
  );

  const activePost = posts[activeIndex] ?? posts[0];
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const remaining = posts.filter((post) => post.slug !== featured?.slug);

  return (
    <div className="journal-archive">
      {/* Official React Bits CircularCarousel directly replacing the category tabs */}
      {posts.length > 0 ? (
        <section
          className="band band--white journal-carousel-band"
          aria-label="Journal archive carousel"
        >
          <div className="site-container journal-carousel__head">
            <p className="eyebrow">Browse the journal · Drag or select</p>
            <span className="folio">
              {String(posts.length).padStart(2, "0")} illustrated essays
            </span>
          </div>

          <div className="journal-carousel__stage">
            <CircularCarousel
              items={carouselItems}
              preset="panorama"
              intro="spin"
              cardWidth={220}
              aspectRatio={0.75}
              speed={14}
              captions
              gap={25}
              tilt={0}
              curve={1}
              perspective={1800}
              autoplay="drift"
              interval={3}
              direction="left"
              momentum={0.6}
              snap
              pauseOnHover
              focusOnClick
              draggable
              parallax={0.3}
              stretch={0.5}
              fadeColor="#ffffff"
              depthFade={0.55}
              innerShade={0.6}
              cornerRadius={12}
              onChange={setActiveIndex}
              onItemClick={handleItemClick}
              className="journal-carousel__ring"
            />
          </div>

          {activePost ? (
            <div className="site-container journal-carousel__bar">
              <div className="journal-carousel__meta">
                <span className="folio">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(posts.length).padStart(2, "0")} ·{" "}
                  {activePost.category}
                </span>
                <span className="journal-carousel__reading">
                  {activePost.readingMinutes} min read
                </span>
              </div>

              <TransitionLink
                href={`/writing/${activePost.slug}`}
                className="text-link journal-carousel__cta"
              >
                <span>Read essay</span>
                <span className="cta-arrow" aria-hidden="true">
                  ↗
                </span>
              </TransitionLink>
            </div>
          ) : null}
        </section>
      ) : null}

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

      {/* Remaining essays editorial grid on warm ivory */}
      {remaining.length > 0 ? (
        <section className="band band--paper journal-grid-band">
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
    </div>
  );
}
