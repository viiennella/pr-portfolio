import Image from "next/image";
import type { Metadata } from "next";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { RecordTimeline } from "@/components/record/RecordTimeline";
import {
  archiveCertificates,
  archiveProjects,
  archiveSchoolAndActivities,
} from "@/content/record";
import { getVisibleRecordEntries } from "@/lib/content";
import { focusPillars, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Curriculum — Background & CV",
  description:
    "Verified education, experience, and public relations focus areas for Tevin Windsor in Colombo, Sri Lanka, with a downloadable CV.",
  alternates: { canonical: "/record" },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: `${site.url}/record`,
    siteName: site.name,
    title: `Curriculum — Background & CV | ${site.name}`,
    description:
      "Verified education, experience, and public relations focus areas for Tevin Windsor in Colombo, Sri Lanka, with a downloadable CV.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name} — Curriculum & Background, ${site.location}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Curriculum — Background & CV | ${site.name}`,
    description:
      "Verified education, experience, and public relations focus areas for Tevin Windsor in Colombo, Sri Lanka, with a downloadable CV.",
    images: ["/twitter-image"],
  },
};

export default function RecordPage() {
  const entries = getVisibleRecordEntries();

  return (
    <EditorialReveal immediate className="editorial-page editorial-page--banded">
      {/* Warm ivory opening */}
      <section className="band band--paper band--opening">
        <div className="site-container">
          <header className="page-opening page-opening--flush">
            <div className="folio-line" data-reveal-fade data-reveal-hero>
              <span>{site.name}</span>
              <span>Curriculum · 04</span>
              <span>
                {site.city} / {site.year}
              </span>
            </div>
            <p className="eyebrow" data-reveal-fade data-reveal-hero>
              04. About, chronology &amp; document
            </p>
            <h1 className="page-opening__title">
              <span className="line-mask">
                <span data-reveal-line data-reveal-hero>
                  The <em>Curriculum.</em>
                </span>
              </span>
            </h1>
            <p className="page-opening__deck" data-reveal-fade data-reveal-hero>
              An honest record of verified education, early operational
              experience, and the independent work I am building as I enter
              public relations and strategic communications.
            </p>
          </header>
        </div>
      </section>

      {/* Crisp white About + Focus Pillars */}
      <section className="band band--white" aria-labelledby="about-heading">
        <div className="site-container">
          <div className="curriculum-about curriculum-about--flush">
            <figure className="curriculum-about__portrait">
              <div
                className="editorial-plate curriculum-about__plate"
                data-reveal-plate
                data-reveal-hero
              >
                <Image
                  src="/images/hero/portrait.avif"
                  alt="Editorial portrait of Tevin Windsor, public relations practitioner based in Colombo, Sri Lanka."
                  fill
                  priority
                  sizes="(max-width: 767px) 260px, 300px"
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
                I am based in Colombo, Sri Lanka, with formal training spanning
                information systems, naval architecture, and business
                management — now deliberately moving into public relations,
                reputation strategy, and cultural communications.
              </p>
              <p className="editorial-serif">
                I do not have prior agency experience yet, and I would rather
                demonstrate how I read, structure, and challenge a brief than
                inflate a title. My portfolio pairs verified background with six
                self-initiated dossiers and six editorial essays.
              </p>
              <p className="curriculum-name-note">
                Portfolio presented under {site.name}; formal CV PDF issued
                under {site.legalCvName}.
              </p>
            </div>
          </div>

          <div className="curriculum-pillars" aria-label="Priority focus areas">
            {focusPillars.map((pillar) => (
              <div
                className={`curriculum-pillar curriculum-pillar--${pillar.accent}`}
                key={pillar.number}
                data-reveal-fade
              >
                <span className="folio">{pillar.number} · Priority</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* High-contrast deep-ink credential spotlight band */}
      <section className="band band--ink" aria-label="Selected highlights">
        <div className="site-container">
          <div className="studies-band-head studies-band-head--on-dark" data-reveal-fade>
            <p className="eyebrow eyebrow--on-dark">At a glance</p>
            <span className="folio folio--on-dark">Verified credentials</span>
          </div>
          <div className="curriculum-spotlight-grid">
            <article className="curriculum-stat" data-reveal-fade>
              <span className="curriculum-stat__num">May–Sep 2025</span>
              <h3>City of Dreams – Melco Resorts</h3>
              <p>Trainee Gaming &amp; IT (Pre-Opening) · Colombo</p>
            </article>
            <article className="curriculum-stat" data-reveal-fade>
              <span className="curriculum-stat__num">GPA 4.0</span>
              <h3>HND in Information Systems</h3>
              <p>NIBM – Sri Lanka · Mar 2023 – May 2025</p>
            </article>
            <article className="curriculum-stat" data-reveal-fade>
              <span className="curriculum-stat__num">2023–2024</span>
              <h3>Diploma in Naval Architecture</h3>
              <p>Lloyd&apos;s Maritime Academy, United Kingdom</p>
            </article>
            <article className="curriculum-stat" data-reveal-fade>
              <span className="curriculum-stat__num">Founder</span>
              <h3>NIBM Chess Club</h3>
              <p>Student leadership alongside Business Management study</p>
            </article>
          </div>
        </div>
      </section>

      {/* Warm ivory chronology + expandable verified archive */}
      <section className="band band--paper">
        <div className="site-container">
          <div className="record-main record-main--flush">
            <aside className="record-chapter-label" aria-hidden="true">
              <span className="eyebrow">Chronology</span>
              <span className="record-chapter-label__num">01—</span>
            </aside>
            <RecordTimeline entries={entries} />
          </div>

          <div className="curriculum-archive" aria-label="Additional verified CV details">
            <div className="studies-band-head" data-reveal-fade>
              <p className="eyebrow">Further verified background</p>
              <span className="folio">Certificates, projects &amp; school</span>
            </div>

            <details className="cv-disclosure" open={false}>
              <summary>
                <span>Technical certificates &amp; AutoCad diploma</span>
                <span className="cv-disclosure__meta">
                  05 credentials <span aria-hidden="true">+</span>
                </span>
              </summary>
              <div className="cv-disclosure__body">
                <ul className="cv-list">
                  {archiveCertificates.map((cert) => (
                    <li key={cert.title}>
                      <div>
                        <strong>{cert.title}</strong>
                        <span>{cert.issuer}</span>
                        {"note" in cert && cert.note ? <p>{cert.note}</p> : null}
                      </div>
                      <time>{cert.period}</time>
                    </li>
                  ))}
                </ul>
              </div>
            </details>

            <details className="cv-disclosure">
              <summary>
                <span>Academic &amp; technical projects</span>
                <span className="cv-disclosure__meta">
                  03 projects <span aria-hidden="true">+</span>
                </span>
              </summary>
              <div className="cv-disclosure__body">
                <ul className="cv-list">
                  {archiveProjects.map((project) => (
                    <li key={project.title}>
                      <div>
                        <strong>{project.title}</strong>
                        <p>{project.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </details>

            <details className="cv-disclosure">
              <summary>
                <span>Education summary &amp; activities</span>
                <span className="cv-disclosure__meta">
                  Royal College · 2008–2022 <span aria-hidden="true">+</span>
                </span>
              </summary>
              <div className="cv-disclosure__body">
                <div className="cv-summary-grid">
                  <div>
                    <p className="eyebrow">Secondary education</p>
                    <strong>{archiveSchoolAndActivities.school.institution}</strong>
                    <p>{archiveSchoolAndActivities.school.period}</p>
                    <p>{archiveSchoolAndActivities.school.summary}</p>
                  </div>
                  <div>
                    <p className="eyebrow">Activities &amp; leadership</p>
                    <ul className="cv-bullets">
                      {archiveSchoolAndActivities.activities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* Soft green formal CV download band */}
      <section className="band band--pale">
        <div className="site-container">
          <div className="record-cv record-cv--flush" data-reveal-fade>
            <div>
              <p className="eyebrow">Formal document</p>
              <h2>Prefer the complete PDF?</h2>
              <p className="editorial-serif">
                Download the current CV issued under {site.legalCvName} for
                formal applications, full academic details, and direct contact
                information.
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
          </div>
        </div>
      </section>
    </EditorialReveal>
  );
}
