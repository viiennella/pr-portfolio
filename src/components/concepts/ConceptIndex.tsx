"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import type { Concept } from "@/types/content";
import { TransitionLink } from "@/components/site/TransitionLink";

const filters = [
  "All",
  "Reputation & issues",
  "Technology",
  "Arts & culture",
  "Travel & place",
  "Consumer & retail",
  "Design & heritage",
];

export function ConceptIndex({ concepts }: { concepts: Concept[] }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeSlug, setActiveSlug] = useState(concepts[0]?.slug ?? "");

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

  return (
    <section className="concept-index" aria-label="Selected strategic studies">
      <div
        className="filter-tabs"
        role="group"
        aria-label="Filter studies by sector"
      >
        {filters.map((filter) => (
          <button
            className="filter-tab"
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
        <div role="list" aria-label="Studies list">
          {visibleConcepts.map((concept) => (
            <article
              className={`concept-row${activeSlug === concept.slug ? " is-active" : ""}`}
              key={concept.slug}
              role="listitem"
              onMouseEnter={() => setActiveSlug(concept.slug)}
            >
              <TransitionLink
                href={`/concepts/${concept.slug}`}
                className="concept-row__link"
                onFocus={() => setActiveSlug(concept.slug)}
                onPointerEnter={() => setActiveSlug(concept.slug)}
                aria-label={`Open study ${concept.number}: ${concept.title}`}
              >
                <span className="concept-row__number">{concept.number}</span>
                <span className="concept-row__main">
                  <span className="concept-row__title">{concept.title}</span>
                  <span className="concept-row__deck">{concept.deck}</span>
                  {concept.status !== "verified" ? (
                    <span className="concept-row__status-tag">
                      {concept.status === "illustrative"
                        ? "Illustrative study"
                        : "Self-initiated"}
                    </span>
                  ) : null}
                  {concept.coverImage ? (
                    <span className="concept-row__mobile-image">
                      <Image
                        src={concept.coverImage}
                        alt={concept.coverAlt}
                        width={600}
                        height={750}
                        sizes="(max-width: 1023px) 280px, 1px"
                      />
                    </span>
                  ) : null}
                </span>
                <span className="concept-row__sector">{concept.sector}</span>
                <span className="concept-row__year">{concept.year}</span>
                <span className="concept-row__arrow" aria-hidden="true">
                  ↗
                </span>
              </TransitionLink>
            </article>
          ))}

          {visibleConcepts.length === 0 ? (
            <p className="editorial-serif" style={{ paddingBlock: "40px" }}>
              No studies in this category yet. Select All to continue browsing.
            </p>
          ) : null}
        </div>

        <aside className="concept-index__preview" aria-hidden="true">
          {activeConcept && activeConcept.coverImage ? (
            <div className="concept-preview">
              <div className="concept-preview__image">
                <Image
                  key={activeConcept.slug}
                  src={activeConcept.coverImage}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 30vw, 1px"
                />
              </div>
              <span className="folio">
                FIG. {activeConcept.number} / {activeConcept.sector}
              </span>
            </div>
          ) : null}
        </aside>
      </div>
    </section>
  );
}
