import type { Metadata } from "next";
import { ConceptIndex } from "@/components/concepts/ConceptIndex";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { getVisibleConcepts } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Studies",
  description:
    "Self-initiated strategic dossiers exploring reputation, positioning, launches, and cultural partnerships.",
  alternates: { canonical: "/concepts" },
  openGraph: {
    title: `Studies — ${site.name}`,
    description:
      "Different rooms. Different stakes. One question: what should people understand, remember, and repeat?",
  },
};

export default function ConceptsPage() {
  const visibleConcepts = getVisibleConcepts();
  const countLabel = String(visibleConcepts.length).padStart(2, "0");

  return (
    <EditorialReveal immediate className="editorial-page editorial-page--banded">
      <section className="band band--white band--opening">
        <div className="site-container">
          <header className="page-opening page-opening--flush">
            <div className="folio-line" data-reveal-fade data-reveal-hero>
              <span>{site.name}</span>
              <span>Studies · 01–{countLabel}</span>
              <span>
                {site.city} / {site.year}
              </span>
            </div>
            <p className="eyebrow" data-reveal-fade data-reveal-hero>
              02. Self-initiated strategic exercises
            </p>
            <h1 className="page-opening__title">
              <span className="line-mask">
                <span data-reveal-line data-reveal-hero>
                  Selected <em>Studies.</em>
                </span>
              </span>
            </h1>
            <div className="page-opening__split" data-reveal-fade data-reveal-hero>
              <p className="page-opening__deck">
                Different rooms. Different stakes. The same discipline: find the
                honest editorial opening and build a route from idea to public
                understanding.
              </p>
              <p className="studies-disclaimer" role="note">
                Every dossier is an illustrative self-initiated exercise, never
                commissioned client work. Proposed measures are targets for
                evaluation.
              </p>
            </div>
          </header>
        </div>
      </section>

      <ConceptIndex concepts={visibleConcepts} />
    </EditorialReveal>
  );
}
