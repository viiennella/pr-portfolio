import type { Metadata } from "next";
import { RecordTimeline } from "@/components/record/RecordTimeline";
import { getVisibleRecordEntries } from "@/lib/content";
export const metadata: Metadata = {
  title: "The Record",
  description:
    "A considered chronology of experience, education and independent work.",
  alternates: { canonical: "/record" },
  openGraph: {
    title: "The Record / [YOUR NAME]",
    description: "Experience, education and the work behind the point of view.",
    images: [{ url: "/images/og/record.jpg", width: 1200, height: 630 }],
  },
};
export default function RecordPage() {
  const entries = getVisibleRecordEntries();
  return (
    <article className="record-page">
      <header className="record-opening site-container">
        <p className="eyebrow">The Signal Edition / Dossier 04</p>
        <h1 className="display-blackletter">The Record.</h1>
        <p className="record-opening__deck">
          A chronology of the work, study and decisions that have shaped my
          practice. Specific where it can be verified. Quiet where it cannot.
        </p>
        <div className="record-opening__meta">
          <span className="folio">
            EXPERIENCE / EDUCATION / INDEPENDENT WORK
          </span>
          <span className="folio">[CITY] / SRI LANKA</span>
        </div>
      </header>
      <div className="site-container record-main">
        <aside className="record-chapter-label" aria-hidden="true">
          <span className="eyebrow">Chronology</span>
          <span className="display-blackletter">01—</span>
        </aside>
        <RecordTimeline entries={entries} />
      </div>
      <section className="record-cv site-container">
        <div>
          <p className="eyebrow">A concise version</p>
          <h2>Prefer the document?</h2>
          <p>
            Download the current, approved CV for a formal chronology and
            contact details.
          </p>
        </div>
        <a className="text-link" href="/files/TevinWijeratne_CV-1.pdf" download>
          Download CV <span aria-hidden="true"> </span> ↓
        </a>
      </section>
    </article>
  );
}
