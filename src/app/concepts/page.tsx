import type { Metadata } from "next";
import { ConceptIndex } from "@/components/concepts/ConceptIndex";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { getVisibleConcepts } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Studies",
  description:
    "Six self-initiated strategic dossiers exploring reputation, positioning, launches, and cultural partnerships.",
  alternates: { canonical: "/concepts" },
  openGraph: {
    title: `Studies — ${site.name}`,
    description:
      "Different rooms. Different stakes. One question: what should people understand, remember, and repeat?",
  },
};

export default function ConceptsPage() {
  const visibleConcepts = getVisibleConcepts();

  return (
    <EditorialReveal immediate className="editorial-page">
      <div className="site-container">
        <header className="page-opening">
          <div className="folio-line" data-reveal-fade data-reveal-hero>
            <span>{site.name}</span>
            <span>Studies / 01–06</span>
            <span>{site.city} / {site.year}</span>
          </div>
          <p className="eyebrow" data-reveal-fade data-reveal-hero>
            02 / Self-initiated strategic exercises
          </p>
          <h1 className="page-opening__title">
            <span className="line-mask">
              <span data-reveal-line data-reveal-hero>
                Selected <em>Studies.</em>
              </span>
            </span>
          </h1>
          <p className="page-opening__deck" data-reveal-fade data-reveal-hero>
            Different rooms. Different stakes. The same discipline: find the
            honest editorial opening and build a route from idea to public
            understanding.
          </p>
        </header>

        <div className="studies-note" role="note" data-reveal-fade>
          <span aria-hidden="true">*</span>
          <p>
            Every dossier in this archive is a self-initiated illustrative
            exercise, not commissioned client work. Proposed measures are
            targets for evaluation, never reported results.
          </p>
        </div>

        <ConceptIndex concepts={visibleConcepts} />
      </div>
    </EditorialReveal>
  );
}
