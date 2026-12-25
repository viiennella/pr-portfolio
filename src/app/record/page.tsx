import Image from "next/image";
import type { Metadata } from "next";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { RecordTimeline } from "@/components/record/RecordTimeline";
import { getVisibleRecordEntries } from "@/lib/content";
import { focusPillars, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Curriculum",
  description:
    "About Tevin Windsor, areas of focus, chronology, and downloadable CV.",
  alternates: { canonical: "/record" },
  openGraph: {
    title: `Curriculum — ${site.name}`,
    description:
      "Background, career transition into PR & strategic communications, focus areas, and CV.",
  },
};

export default function RecordPage() {
  const entries = getVisibleRecordEntries();

  return (
    <EditorialReveal immediate className="editorial-page">
      <div className="site-container">
        <header className="page-opening">
          <div className="folio-line" data-reveal-fade data-reveal-hero>
            <span>{site.name}</span>
            <span>Curriculum / 04</span>
            <span>{site.city} / {site.year}</span>
          </div>
          <p className="eyebrow" data-reveal-fade data-reveal-hero>
            04 / About, chronology &amp; document
          </p>
          <h1 className="page-opening__title">
            <span className="line-mask">
              <span data-reveal-line data-reveal-hero>
                The <em>Curriculum.</em>
              </span>
            </span>
          </h1>
          <p className="page-opening__deck" data-reveal-fade data-reveal-hero>
            An honest account of where I stand today, the disciplines I am
            studying closely, and the work I am building as I enter public
            relations and strategic communications.
          </p>
        </header>

        <section className="curriculum-about" aria-labelledby="about-heading">
          <figure className="curriculum-about__portrait">
            <div
              className="editorial-plate curriculum-about__plate"
              data-reveal-plate
              data-reveal-hero
            >
              <Image
                src="/images/hero/portrait.avif"
                alt="Editorial portrait of Tevin Windsor."
                fill
                priority
                sizes="(max-width: 767px) 260px, 280px"
              />
            </div>
            <figcaption className="caption" data-reveal-fade data-reveal-hero>
              {site.name} — {site.location}
            </figcaption>
          </figure>

          <div className="curriculum-about__copy" data-reveal-fade data-reveal-hero>
            <p className="eyebrow">About</p>
            <h2 id="about-heading">
              Entering the field through <em>research and judgement.</em>
            </h2>
            <p className="editorial-serif">
              I am based in Colombo, Sri Lanka, and deliberately pivoting into
              public relations, reputation, and cultural communications. I do
              not have prior agency experience yet — and I would rather prove
              how I read, structure, and challenge a brief than inflate a job
              title.
            </p>
            <p className="editorial-serif">
              My curiosity starts where reputation meets real behaviour: how
              organisations prepare for difficult questions, how clear
              positioning replaces noise, and how fashion, design, and cultural
              work deserve thoughtful journalism rather than quick slogans.
            </p>
          </div>
        </section>

        <section className="curriculum-pillars" aria-label="Priority focus areas">
          {focusPillars.map((pillar) => (
            <div
              className={`curriculum-pillar curriculum-pillar--${pillar.accent}`}
              key={pillar.number}
              data-reveal-fade
            >
              <span className="folio">{pillar.number} / Priority</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.summary}</p>
            </div>
          ))}
        </section>

        <div className="record-main">
          <aside className="record-chapter-label" aria-hidden="true">
            <span className="eyebrow">Chronology</span>
            <span className="record-chapter-label__num">01—</span>
          </aside>
          <RecordTimeline entries={entries} />
        </div>

        <section className="record-cv" data-reveal-fade>
          <div>
            <p className="eyebrow">Formal document</p>
            <h2>Prefer the CV?</h2>
            <p className="editorial-serif">
              Download the current PDF version for a formal summary and direct
              contact details.
            </p>
          </div>
          <a
            className="cta-primary"
            href="/files/TevinWijeratne_CV-1.pdf"
            download
          >
            <span>Download CV</span>
            <span aria-hidden="true">↓</span>
          </a>
        </section>
      </div>
    </EditorialReveal>
  );
}
