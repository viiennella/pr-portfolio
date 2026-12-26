"use client";
import { useCallback, useMemo, useState } from "react";
import type { Article } from "@/types/content";
import { useRouteTransition } from "@/components/motion/RouteTransitionProvider";
import { TransitionLink } from "@/components/site/TransitionLink";
import CircularCarousel, {
  type CircularCarouselItem,
} from "@/components/writing/CircularCarousel";

/**
 * Large immersive editorial panorama powered by React Bits CircularCarousel.
 * Positioned immediately after the featured essay band on a crisp white ground
 * so `fadeColor="#ffffff"` blends invisibly into the section canvas.
 *
 * Clicking a side card brings it to center focus; clicking the centered card
 * opens the essay. A quiet editorial caption rail below always offers a direct
 * accessible link to the currently focused essay.
 */
export function JournalCarousel({ posts }: { posts: Article[] }) {
  const { navigate } = useRouteTransition();
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo<CircularCarouselItem[]>(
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

  if (posts.length === 0) return null;

  const activePost = posts[activeIndex] ?? posts[0];

  return (
    <section
      className="band band--white journal-carousel-band"
      aria-label="Journal archive panorama"
    >
      <div className="site-container journal-carousel__head">
        <p className="eyebrow">Archive panorama · Drag or select</p>
        <span className="folio">
          {String(posts.length).padStart(2, "0")} illustrated essays
        </span>
      </div>

      <div className="journal-carousel__stage">
        <CircularCarousel
          items={items}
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

      <div className="site-container journal-carousel__bar">
        <div className="journal-carousel__meta">
          <span className="folio">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(posts.length).padStart(2, "0")} · {activePost.category}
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
    </section>
  );
}
