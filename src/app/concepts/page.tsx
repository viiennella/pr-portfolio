import type { Metadata } from "next";
import { ConceptIndex } from "@/components/concepts/ConceptIndex";
import { getVisibleConcepts } from "@/lib/content";
export const metadata: Metadata = {
  title: "Concepts",
  description:
    "Selected strategic thinking on place, leadership, culture, launches and reputation.",
  alternates: { canonical: "/concepts" },
  openGraph: {
    title: "The Index / [YOUR NAME]",
    description:
      "Different rooms. Different stakes. One question: what should people understand, remember and repeat?",
    images: [
      {
        url: "/images/og/concepts.jpg",
        width: 1200,
        height: 630,
        alt: "The Signal Edition: selected concept dossiers",
      },
    ],
  },
};
export default function ConceptsPage() {
  const visibleConcepts = getVisibleConcepts();
  return (
    <main id="main-content" className="editorial-page concepts-page">
      <header className="page-heading concepts-heading">
        <div className="folio-line">
          <span>THE SIGNAL EDITION</span>
          <span>INDEX / 01-06</span>
          <span>[CITY] / [YEAR]</span>
        </div>
        <p className="eyebrow">Selected thinking / case files</p>
        <h1>
          The <em>Index.</em>
        </h1>
        <p className="page-heading__standfirst">
          Different rooms. Different stakes. The same question: what should
          people understand, remember, and repeat? These dossiers show how I
          approach that question.
        </p>
      </header>
      <div className="concepts-page__note" role="note">
        <span className="concepts-page__note-mark">*</span>
        <p>
          Entries marked illustrative are self-initiated strategic exercises.
          They are not commissioned client work, and proposed measures are not
          reported results.
        </p>
      </div>
      <ConceptIndex concepts={visibleConcepts} />
    </main>
  );
}
