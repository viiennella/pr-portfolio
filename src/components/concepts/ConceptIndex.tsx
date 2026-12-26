"use client";
import Image from "next/image";
import { useCallback, useMemo, useState } from "react";
import type { Concept } from "@/types/content";
import { useEditorialTabTransition } from "@/components/motion/useEditorialTabTransition";
import { EditorialTabRail } from "@/components/site/EditorialTabRail";
import { TransitionLink } from "@/components/site/TransitionLink";

export function ConceptIndex({ concepts }: { concepts: Concept[] }) {
  const filters = useMemo(
    () => ["All", ...Array.from(new Set(concepts.map((c) => c.sector)))],
    [concepts],
  );

  const getDefaultPreviewSlug = useCallback(
    (filter: string) => {
      const nextList =
        filter === "All"
          ? concepts
          : concepts.filter((item) => item.sector === filter);
      const nextFeat = nextList.find((item) => item.featured) ?? nextList[0];
      const nextRest = nextList.filter((item) => item.slug !== nextFeat?.slug);
      return nextRest[2]?.slug ?? nextRest[0]?.slug ?? nextFeat?.slug ?? "";
    },
    [concepts],
  );

  const [hoveredSlug, setHoveredSlug] = useState(() =>
    getDefaultPreviewSlug("All"),
  );

  const { activeKey, displayedKey, panelRef, selectTab } =
    useEditorialTabTransition({
      items: filters,
      initialKey: "All",
      onBeforeSwap: (nextFilter) => {
        setHoveredSlug(getDefaultPreviewSlug(nextFilter));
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
  const featured =
    visibleConcepts.find((c) => c.featured) ?? visibleConcepts[0];
  const remaining = visibleConcepts.filter((c) => c.slug !== featured?.slug);
  const paired = remaining.slice(0, 2);
  const ledger = remaining.slice(2);

  const activePreview =
    ledger.find((c) => c.slug === hoveredSlug) ??
    visibleConcepts.find((c) => c.slug === hoveredSlug) ??
    ledger[0] ??
    remaining[0];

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
        {ledger.length > 0 ? (
          <section
            className="band band--white studies-ledger-band"
            aria-label="Additional studies archive"
            data-tab-section
          >
            <div className="site-container">
              <div className="studies-band-head" data-tab-type>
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
                    <div className="concept-preview" data-tab-image>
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
