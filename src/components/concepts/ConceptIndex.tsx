"use client";
import Image from "next/image";
import { useCallback, useMemo, useState } from "react";
import type { Concept } from "@/types/content";
import { useEditorialTabTransition } from "@/components/motion/useEditorialTabTransition";
import { EditorialTabRail } from "@/components/site/EditorialTabRail";
import { TransitionLink } from "@/components/site/TransitionLink";

type LedgerSort = "number" | "newest" | "title";

const PAGE_SIZE = 6;

const SORT_OPTIONS: { key: LedgerSort; label: string }[] = [
  { key: "number", label: "Number" },
  { key: "newest", label: "Newest" },
  { key: "title", label: "A–Z" },
];

function compareByNumber(a: Concept, b: Concept) {
  const numA = Number.parseInt(a.number, 10);
  const numB = Number.parseInt(b.number, 10);
  if (!Number.isNaN(numA) && !Number.isNaN(numB) && numA !== numB) {
    return numA - numB;
  }
  return a.number.localeCompare(b.number);
}

function sortLedgerItems(items: Concept[], sortBy: LedgerSort): Concept[] {
  const next = [...items];
  if (sortBy === "newest") {
    return next.sort((a, b) => {
      const yearA = Number.parseInt(a.year, 10);
      const yearB = Number.parseInt(b.year, 10);
      if (!Number.isNaN(yearA) && !Number.isNaN(yearB) && yearA !== yearB) {
        return yearB - yearA;
      }
      return compareByNumber(b, a);
    });
  }
  if (sortBy === "title") {
    return next.sort((a, b) =>
      a.title.localeCompare(b.title, undefined, { sensitivity: "base" }),
    );
  }
  return next.sort(compareByNumber);
}

export function ConceptIndex({ concepts }: { concepts: Concept[] }) {
  const filters = useMemo(
    () => ["All", ...Array.from(new Set(concepts.map((c) => c.sector)))],
    [concepts],
  );

  const [sortBy, setSortBy] = useState<LedgerSort>("number");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const getDefaultPreviewSlug = useCallback(
    (filter: string, nextSort: LedgerSort) => {
      const nextList =
        filter === "All"
          ? concepts
          : concepts.filter((item) => item.sector === filter);
      const nextFeat = nextList.find((item) => item.featured) ?? nextList[0];
      const nextRest = nextList.filter((item) => item.slug !== nextFeat?.slug);
      const nextLedger = sortLedgerItems(nextRest.slice(2), nextSort);
      return (
        nextLedger[0]?.slug ?? nextRest[0]?.slug ?? nextFeat?.slug ?? ""
      );
    },
    [concepts],
  );

  const [hoveredSlug, setHoveredSlug] = useState(() =>
    getDefaultPreviewSlug("All", "number"),
  );

  const { activeKey, displayedKey, panelRef, selectTab } =
    useEditorialTabTransition({
      items: filters,
      initialKey: "All",
      onBeforeSwap: (nextFilter) => {
        setVisibleCount(PAGE_SIZE);
        setHoveredSlug(getDefaultPreviewSlug(nextFilter, sortBy));
      },
    });

  const visibleConcepts = useMemo(
    () =>
      displayedKey === "All"
        ? concepts
        : concepts.filter((concept) => concept.sector === displayedKey),
    [displayedKey, concepts],
  );

  // Featured study is driven dynamically by `featured: true` (falls back to first study).
  const { featured, remaining, paired, sortedLedger } = useMemo(() => {
    const nextFeatured =
      visibleConcepts.find((c) => c.featured) ?? visibleConcepts[0];
    const nextRemaining = visibleConcepts.filter(
      (c) => c.slug !== nextFeatured?.slug,
    );
    return {
      featured: nextFeatured,
      remaining: nextRemaining,
      paired: nextRemaining.slice(0, 2),
      sortedLedger: sortLedgerItems(nextRemaining.slice(2), sortBy),
    };
  }, [visibleConcepts, sortBy]);

  const visibleLedger = useMemo(
    () => sortedLedger.slice(0, visibleCount),
    [sortedLedger, visibleCount],
  );
  const remainingCount = Math.max(0, sortedLedger.length - visibleLedger.length);

  const activePreview =
    visibleLedger.find((c) => c.slug === hoveredSlug) ??
    visibleLedger[0] ??
    remaining[0];

  const handleSortChange = useCallback(
    (nextSort: LedgerSort) => {
      if (nextSort === sortBy) return;
      setSortBy(nextSort);
      setVisibleCount(PAGE_SIZE);
      setHoveredSlug(getDefaultPreviewSlug(displayedKey, nextSort));
    },
    [displayedKey, getDefaultPreviewSlug, sortBy],
  );

  const handleLoadMore = useCallback(() => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  }, []);

  const activeTabIndex = Math.max(0, filters.indexOf(activeKey));

  return (
    <div className="studies-archive">
      {/* Filter rail on crisp white */}
      <section className="band band--white band--tight">
        <div className="site-container">
          <div className="studies-toolbar">
            <EditorialTabRail
              items={filters}
              activeKey={activeKey}
              onSelect={selectTab}
              label="Filter studies by sector"
              panelId="studies-tabpanel"
              idPrefix="studies"
            />
            <p className="studies-toolbar__count" aria-live="polite">
              {String(
                activeKey === "All"
                  ? concepts.length
                  : concepts.filter((c) => c.sector === activeKey).length,
              ).padStart(2, "0")}{" "}
              {(activeKey === "All"
                ? concepts.length
                : concepts.filter((c) => c.sector === activeKey).length) === 1
                ? "dossier"
                : "dossiers"}
            </p>
          </div>
        </div>
      </section>

      <div
        ref={panelRef}
        id="studies-tabpanel"
        role="tabpanel"
        aria-labelledby={`studies-tab-${activeTabIndex}`}
        className="studies-tabpanel"
      >
        {/* Featured dossier on high-contrast deep ink band */}
        {featured ? (
          <section
            className="band band--ink studies-feature-band"
            aria-label="Featured study"
            data-tab-section
          >
            <div className="site-container">
              <article className="study-spotlight">
                <div className="study-spotlight__copy">
                  <div className="study-spotlight__kicker" data-tab-type>
                    <span className="eyebrow eyebrow--on-dark">
                      Featured dossier · Study {featured.number}
                    </span>
                    <span className="study-spotlight__sector">
                      {featured.sector} · {featured.year}
                    </span>
                  </div>

                  <h2 className="study-spotlight__title" data-tab-type>
                    <TransitionLink href={`/concepts/${featured.slug}`}>
                      {featured.title}
                    </TransitionLink>
                  </h2>

                  <p className="study-spotlight__deck" data-tab-type>
                    {featured.deck}
                  </p>

                  <p className="study-spotlight__services" data-tab-type>
                    {featured.services.join(" · ")}
                  </p>

                  <p className="study-spotlight__status" data-tab-type>
                    {featured.status === "illustrative"
                      ? "Self-initiated illustrative exercise — not client work"
                      : "Self-initiated dossier"}
                  </p>

                  <div data-tab-type>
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
                </div>

                {featured.coverImage ? (
                  <TransitionLink
                    href={`/concepts/${featured.slug}`}
                    className="study-spotlight__media"
                    aria-label={`Open featured study ${featured.title}`}
                  >
                    <div
                      className="editorial-plate study-spotlight__plate"
                      data-tab-image
                    >
                      <Image
                        src={featured.coverImage}
                        alt={featured.coverAlt}
                        fill
                        priority
                        sizes="(max-width: 1023px) 92vw, 560px"
                      />
                    </div>
                    <span className="study-spotlight__caption" data-tab-type>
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
            data-tab-section
          >
            <div className="site-container">
              <div className="studies-band-head" data-tab-type>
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
                    data-tab-card
                  >
                    <TransitionLink
                      href={`/concepts/${concept.slug}`}
                      className="paired-study__link"
                    >
                      {concept.coverImage ? (
                        <div
                          className="editorial-plate paired-study__plate"
                          data-tab-image
                        >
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
        {sortedLedger.length > 0 ? (
          <section
            id="additional-dossiers"
            className="band band--white studies-ledger-band"
            aria-label="Additional studies archive"
            data-tab-section
          >
            <div className="site-container">
              <div className="studies-band-head studies-ledger-head" data-tab-type>
                <div className="studies-ledger-head__title">
                  <p className="eyebrow">Additional Dossiers</p>
                  <span className="folio" aria-live="polite">
                    Showing {String(visibleLedger.length).padStart(2, "0")} of{" "}
                    {String(sortedLedger.length).padStart(2, "0")}{" "}
                    {sortedLedger.length === 1 ? "dossier" : "dossiers"}
                  </span>
                </div>

                <div
                  className="studies-sort"
                  role="group"
                  aria-label="Sort additional dossiers"
                >
                  <span className="studies-sort__label">Sort</span>
                  {SORT_OPTIONS.map((option) => (
                    <button
                      key={option.key}
                      type="button"
                      className={`studies-sort__btn${sortBy === option.key ? " is-active" : ""}`}
                      aria-pressed={sortBy === option.key}
                      onClick={() => handleSortChange(option.key)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="concept-index__layout">
                <div className="concept-index__list-col">
                  <div role="list" aria-label="Archive list">
                    {visibleLedger.map((concept) => (
                      <article
                        className={`concept-row${activePreview?.slug === concept.slug ? " is-active" : ""}`}
                        key={concept.slug}
                        role="listitem"
                        data-tab-card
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
                          <span className="concept-row__year">
                            {concept.year}
                          </span>
                          <span className="concept-row__arrow" aria-hidden="true">
                            ↗
                          </span>
                        </TransitionLink>
                      </article>
                    ))}
                  </div>

                  {remainingCount > 0 ? (
                    <div className="studies-load-more">
                      <button
                        type="button"
                        className="studies-load-more__btn"
                        onClick={handleLoadMore}
                      >
                        <span>
                          Load more ({Math.min(PAGE_SIZE, remainingCount)} of{" "}
                          {remainingCount} remaining)
                        </span>
                        <span className="cta-arrow" aria-hidden="true">
                          ↓
                        </span>
                      </button>
                    </div>
                  ) : null}
                </div>

                <aside className="concept-index__preview" aria-hidden="true">
                  {activePreview ? (
                    <div className="concept-preview" data-tab-image>
                      <div className="concept-preview__image">
                        {activePreview.coverImage ? (
                          <Image
                            key={activePreview.slug}
                            src={activePreview.coverImage}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 30vw, 1px"
                            className="concept-preview__active-img"
                          />
                        ) : null}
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
          <section className="band band--paper" data-tab-section>
            <div className="site-container">
              <p className="editorial-serif" data-tab-type>
                No studies in this sector yet. Select All to continue browsing.
              </p>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
