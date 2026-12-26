"use client";
import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import type { Article } from "@/types/content";
import { useRouteTransition } from "@/components/motion/RouteTransitionProvider";
import { TransitionLink } from "@/components/site/TransitionLink";
import CircularCarousel, {
  type CircularCarouselItem,
} from "@/components/writing/CircularCarousel";

const MOBILE_QUERY = "(max-width: 767px)";

function subscribeMobile(onStoreChange: () => void) {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener("change", onStoreChange);
  return () => mql.removeEventListener("change", onStoreChange);
}

function getMobileSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function getServerMobileSnapshot() {
  return false;
}

export function WritingIndex({ posts }: { posts: Article[] }) {
  const { navigate } = useRouteTransition();
  const [activeIndex, setActiveIndex] = useState(0);
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    getServerMobileSnapshot,
  );

  // Every essay remains reachable from the Orbit carousel.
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

  return (
    <div className="journal-archive">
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

      {/* Orbit carousel directly below Featured (replaces the Essays grid) */}
      {posts.length > 0 ? (
        <section
          id="journal-carousel"
          className="band band--white journal-carousel-band"
          aria-label="Journal essays carousel"
        >
          <div className="site-container journal-carousel__head">
            <p className="eyebrow">Browse all essays · Drag, hover or select</p>
            <span className="folio">
              {String(posts.length).padStart(2, "0")} illustrated essays
            </span>
          </div>

          <div className="journal-carousel__stage">
            <CircularCarousel
              items={carouselItems}
              preset="orbit"
              intro="rise"
              cardWidth={isMobile ? 155 : 260}
              aspectRatio={0.75}
              speed={18}
              captions
              gap={isMobile ? 18 : 26}
              autoplay="drift"
              direction="left"
              momentum={0.25}
              snap={false}
              pauseOnHover
              focusOnClick
              draggable
              parallax={0.25}
              stretch={0.35}
              fadeColor="#ffffff"
              depthFade={0.28}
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
    </div>
  );
}
