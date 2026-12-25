"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import type { Concept } from "@/types/content";
import { TransitionLink } from "@/components/site/TransitionLink";

export function ConceptIndex({ concepts }: { concepts: Concept[] }) {
  const filters = useMemo(
    () => ["All", ...Array.from(new Set(concepts.map((c) => c.sector)))],
    [concepts],
  );
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleConcepts = useMemo(
    () =>
      activeFilter === "All"
        ? concepts
        : concepts.filter((concept) => concept.sector === activeFilter),
    [activeFilter, concepts],
  );

  // Featured study is driven dynamically by `featured: true` (falls back to first study).
  const featured =
    visibleConcepts.find((c) => c.featured) ?? visibleConcepts[0];
  const remaining = visibleConcepts.filter((c) => c.slug !== featured?.slug);
  const paired = remaining.slice(0, 2);
  const ledger = remaining.slice(2);

  const [hoveredSlug, setHoveredSlug] = useState(
    () => ledger[0]?.slug ?? paired[0]?.slug ?? featured?.slug ?? "",
  );

  const activePreview =
    ledger.find((c) => c.slug === hoveredSlug) ??
    visibleConcepts.find((c) => c.slug === hoveredSlug) ??
    ledger[0] ??
    remaining[0];

  return (
    <div className="studies-archive">
      {/* Filter rail on crisp white */}
      <section className="band band--white band--tight">
        <div className="site-container">
          <div className="studies-toolbar">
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
                    const nextList =
                      filter === "All"
                        ? concepts
                        : concepts.filter((item) => item.sector === filter);
                    const nextFeat =
                      nextList.find((item) => item.featured) ?? nextList[0];
                    const nextRest = nextList.filter(
                      (item) => item.slug !== nextFeat?.slug,
                    );
                    setHoveredSlug(
                      nextRest[2]?.slug ??
                        nextRest[0]?.slug ??
                        nextFeat?.slug ??
                        "",
                    );
                  }}
                >
                  {filter}
                </button>
              ))}
            </div>
            <p className="studies-toolbar__count">
              {String(visibleConcepts.length).padStart(2, "0")}{" "}
              {visibleConcepts.length === 1 ? "dossier" : "dossiers"}
            </p>
          </div>
        </div>
      </section>

      {/* Featured dossier on high-contrast deep ink band */}
      {featured ? (
        <section
          className="band band--ink studies-feature-band"
          aria-label="Featured study"
        >
          <div className="site-container">
            <article className="study-spotlight">
              <div className="study-spotlight__copy" data-reveal-fade>
                <div className="study-spotlight__kicker">
                  <span className="eyebrow eyebrow--on-dark">
                    Featured dossier · Study {featured.number}
                  </span>
                  <span className="study-spotlight__sector">
                    {featured.sector} · {featured.year}
                  </span>
                </div>

                <h2 className="study-spotlight__title">
                  <TransitionLink href={`/concepts/${featured.slug}`}>
                    {featured.title}
                  </TransitionLink>
                </h2>

                <p className="study-spotlight__deck">{featured.deck}</p>

                <p className="study-spotlight__services">
                  {featured.services.join(" · ")}
                </p>

                <p className="study-spotlight__status">
                  {featured.status === "illustrative"
                    ? "Self-initiated illustrative exercise — not client work"
                    : "Self-initiated dossier"}
                </p>

                <TransitionLink
                  href={`/concepts/${featured.slug}`}
                  className="cta-primary cta-primary--on-dark"
                >
                  <span>Open dossier {featured.number}</span>
                  <span className="cta-arrow" aria-hidden="true">
                    ↗
                  </span>
                </TransitionLink>
              </div>

              {featured.coverImage ? (
                <TransitionLink
                  href={`/concepts/${featured.slug}`}
                  className="study-spotlight__media"
                  aria-label={`Open featured study ${featured.title}`}
                >
                  <div
                    className="editorial-plate study-spotlight__plate"
                    data-reveal-plate
                  >
                    <Image
                      src={featured.coverImage}
                      alt={featured.coverAlt}
                      fill
                      priority
                      sizes="(max-width: 1023px) 92vw, 560px"
                    />
                  </div>
                  <span className="study-spotlight__caption">
                    FIG. {featured.number} · {featured.clientLabel}
                  </span>
                </TransitionLink>
              ) : null}
            </article>
          </div>
        </section>
      ) : null}

      {/* Paired secondary visual spread on warm ivory */}
      {paired.length > 0 ? (
        <section
          className="band band--paper studies-paired-band"
          aria-label="Selected companion studies"
        >
          <div className="site-container">
            <div className="studies-band-head" data-reveal-fade>
              <p className="eyebrow">Curated pair</p>
              <span className="folio">
                Studies {paired.map((p) => p.number).join(" & ")}
              </span>
            </div>

            <div
              className={`studies-paired-grid${paired.length === 1 ? " is-single" : ""}`}
            >
              {paired.map((concept, idx) => (
                <article
                  key={concept.slug}
                  className={`paired-study paired-study--${idx === 0 ? "lead" : "offset"}`}
                  data-reveal-fade
                >
                  <TransitionLink
                    href={`/concepts/${concept.slug}`}
                    className="paired-study__link"
                  >
                    {concept.coverImage ? (
                      <div className="editorial-plate paired-study__plate">
                        <Image
                          src={concept.coverImage}
                          alt={concept.coverAlt}
                          fill
                          sizes="(max-width: 1023px) 92vw, 560px"
                        />
                      </div>
                    ) : null}
                    <div className="paired-study__meta">
                      <span>
                        Study {concept.number} · {concept.sector}
                      </span>
                      <span>{concept.year}</span>
                    </div>
                    <div className="paired-study__title-row">
                      <h3>{concept.title}</h3>
                      <span className="cta-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </div>
                    <p className="paired-study__deck">{concept.deck}</p>
                    <p className="paired-study__services">
                      {concept.services.join(" · ")}
                    </p>
                  </TransitionLink>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Scalable archive ledger on crisp white for remaining + future studies */}
      {ledger.length > 0 ? (
        <section
          className="band band--white studies-ledger-band"
          aria-label="Additional studies archive"
        >
          <div className="site-container">
            <div className="studies-band-head" data-reveal-fade>
              <p className="eyebrow">Full archive ledger</p>
              <span className="folio">
                {String(ledger.length).padStart(2, "0")} additional dossiers
              </span>
            </div>

            <div className="concept-index__layout">
              <div role="list" aria-label="Archive list">
                {ledger.map((concept) => (
                  <article
                    className={`concept-row${activePreview?.slug === concept.slug ? " is-active" : ""}`}
                    key={concept.slug}
                    role="listitem"
                    onMouseEnter={() => setHoveredSlug(concept.slug)}
                  >
                    <TransitionLink
                      href={`/concepts/${concept.slug}`}
                      className="concept-row__link"
                      onFocus={() => setHoveredSlug(concept.slug)}
                      onPointerEnter={() => setHoveredSlug(concept.slug)}
                      aria-label={`Open study ${concept.number}: ${concept.title}`}
                    >
                      <span className="concept-row__number">
                        {concept.number}
                      </span>
                      <span className="concept-row__main">
                        <span className="concept-row__title">
                          {concept.title}
                        </span>
                        <span className="concept-row__deck">
                          {concept.deck}
                        </span>
                        <span className="concept-row__status-tag">
                          {concept.status === "illustrative"
                            ? "Illustrative study"
                            : "Self-initiated"}
                        </span>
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
                      <span className="concept-row__sector">
                        {concept.sector}
                      </span>
                      <span className="concept-row__year">{concept.year}</span>
                      <span className="concept-row__arrow" aria-hidden="true">
                        ↗
                      </span>
                    </TransitionLink>
                  </article>
                ))}
              </div>

              <aside className="concept-index__preview" aria-hidden="true">
                {activePreview ? (
                  <div className="concept-preview">
                    <div className="concept-preview__image">
                      {ledger.map((item) =>
                        item.coverImage ? (
                          <Image
                            key={item.slug}
                            src={item.coverImage}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 30vw, 1px"
                            className={`crossfade-plate${item.slug === activePreview.slug ? " is-active" : ""}`}
                          />
                        ) : null,
                      )}
                    </div>
                    <span className="folio">
                      FIG. {activePreview.number} · {activePreview.sector}
                    </span>
                  </div>
                ) : null}
              </aside>
            </div>
          </div>
        </section>
      ) : null}

      {visibleConcepts.length === 0 ? (
        <section className="band band--paper">
          <div className="site-container">
            <p className="editorial-serif">
              No studies in this sector yet. Select All to continue browsing.
            </p>
          </div>
        </section>
      ) : null}
    </div>
  );
}
