"use client";
import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import type { Concept } from "@/types/content";
import { TransitionLink } from "@/components/site/TransitionLink";
const filters = [
  "All",
  "Travel & place",
  "Technology",
  "Arts & culture",
  "Consumer & retail",
  "Reputation & issues",
  "Design & heritage",
];
type PreviewStyle = CSSProperties & {
  "--preview-x"?: string;
  "--preview-y"?: string;
};
export function ConceptIndex({ concepts }: { concepts: Concept[] }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeSlug, setActiveSlug] = useState(concepts[0]?.slug ?? "");
  const previewRef = useRef<HTMLDivElement>(null);
  const visibleConcepts = useMemo(
    () =>
      activeFilter === "All"
        ? concepts
        : concepts.filter((concept) => concept.sector === activeFilter),
    [activeFilter, concepts],
  );
  const activeConcept =
    concepts.find((concept) => concept.slug === activeSlug) ??
    visibleConcepts[0];
  function updatePreviewPosition(event: PointerEvent<HTMLDivElement>) {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const bounds = event.currentTarget.getBoundingClientRect();
      previewRef.current?.style.setProperty(
        "--preview-x",
        `${event.clientX - bounds.left}px`,
      );
      previewRef.current?.style.setProperty(
        "--preview-y",
        `${event.clientY - bounds.top}px`,
      );
    }
  }
  return (
    <section
      className="concept-index"
      aria-label="Selected concept dossiers"
      onPointerMove={updatePreviewPosition}
    >
      <div
        className="concept-index__filters"
        role="group"
        aria-label="Filter concepts by sector"
      >
        {filters.map((filter) => (
          <button
            className="filter-chip"
            type="button"
            key={filter}
            aria-pressed={activeFilter === filter}
            onClick={() => {
              setActiveFilter(filter);
              const first =
                filter === "All"
                  ? concepts[0]
                  : concepts.find((item) => item.sector === filter);
              if (first) setActiveSlug(first.slug);
            }}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="concept-index__layout">
        <div
          className="concept-index__list"
          role="list"
          aria-label="Concept dossiers"
        >
          {visibleConcepts.map((concept) => (
            <article
              className={`concept-row ${activeSlug === concept.slug ? "is-active" : ""}`}
              key={concept.slug}
              role="listitem"
              onMouseEnter={() => setActiveSlug(concept.slug)}
            >
              <TransitionLink
                href={`/concepts/${concept.slug}`}
                className="concept-row__link"
                onFocus={() => setActiveSlug(concept.slug)}
                onPointerEnter={() => setActiveSlug(concept.slug)}
                aria-label={`Open dossier ${concept.number}: ${concept.title}`}
              >
                <span className="concept-row__number">{concept.number}</span>
                <span className="concept-row__main">
                  <span className="concept-row__title">{concept.title}</span>
                  <span className="concept-row__deck">{concept.deck}</span>
                  <span className="concept-row__mobile-image">
                    <Image
                      src={concept.coverImage}
                      alt={concept.coverAlt}
                      width={900}
                      height={1125}
                      sizes="(max-width: 720px) 84vw, 1px"
                    />
                  </span>
                </span>
                <span className="concept-row__sector">{concept.sector}</span>
                <span className="concept-row__year">{concept.year}</span>
                <span className="concept-row__arrow" aria-hidden="true">
                  ↗
                </span>
              </TransitionLink>
              {concept.status !== "verified" && (
                <p className="concept-row__status">
                  {concept.status === "illustrative"
                    ? "Illustrative study"
                    : "Self-initiated"}
                </p>
              )}
            </article>
          ))}
          {visibleConcepts.length === 0 && (
            <p className="concept-index__empty">
              No dossiers in this category yet. Return to All to continue
              browsing.
            </p>
          )}
        </div>
        <aside className="concept-index__preview" aria-hidden="true">
          {activeConcept && (
            <div className="concept-preview" ref={previewRef}>
              <div className="concept-preview__image">
                <Image
                  key={activeConcept.slug}
                  src={activeConcept.coverImage}
                  alt=""
                  fill
                  sizes="(min-width: 1100px) 32vw, 1px"
                  priority={false}
                />
              </div>
              <span className="concept-preview__caption">
                {activeConcept.number} / {activeConcept.sector}
              </span>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
