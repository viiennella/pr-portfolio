import Image from "next/image";
import type { ReactNode } from "react";
import { TransitionLink } from "@/components/site/TransitionLink";
import { DossierChapters } from "@/components/concepts/DossierChapters";
import type { Concept } from "@/types/content";
const chapters = [
  { id: "context", label: "Context" },
  { id: "challenge", label: "Challenge" },
  { id: "insight", label: "Insight" },
  { id: "strategy", label: "Strategy" },
  { id: "execution", label: "Execution" },
  { id: "evidence", label: "Evidence" },
  { id: "reflection", label: "Reflection" },
];
function Chapter({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="dossier-chapter"
      data-dossier-reveal
      aria-labelledby={`${id}-title`}
    >
      <div className="dossier-chapter__number">
        {number} / {title}
      </div>
      <div>
        <h2 id={`${id}-title`}>{title}</h2>
        <div className="dossier-chapter__copy">{children}</div>
      </div>
    </section>
  );
}
export function ConceptDetail({
  concept,
  nextConcept,
}: {
  concept: Concept;
  nextConcept?: Concept;
}) {
  const isIllustrative = concept.status === "illustrative";
  return (
    <main
      id="main-content"
      className="editorial-page dossier-page"
      data-dossier-root
    >
      <header className="dossier-cover">
        <div className="folio-line">
          <span>CASE FILE /{concept.number}</span>
          <span>{concept.sector}</span>
          <span>{concept.year}</span>
        </div>
        <div className="dossier-cover__heading">
          <p className="eyebrow">{concept.clientLabel}</p>
          <h1>{concept.title}</h1>
          <p className="dossier-cover__deck">{concept.deck}</p>
          <div className="dossier-cover__meta">
            <span>{concept.services.join(" / ")}</span>
            <span
              className={`evidence-stamp evidence-stamp--${concept.status}`}
            >
              {isIllustrative
                ? "Illustrative study / not client work"
                : concept.status === "verified"
                  ? "Verified work"
                  : "Self-initiated work"}
            </span>
          </div>
        </div>
        <figure className="dossier-cover__image">
          <Image
            src={concept.coverImage}
            alt={concept.coverAlt}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 88vw"
          />
          <figcaption>
            FIG. {concept.number} / {concept.coverAlt}
          </figcaption>
        </figure>
      </header>
      <div className="dossier-body">
        <DossierChapters chapters={chapters} />
        <div className="dossier-body__main">
          <Chapter id="context" number="01" title="Context">
            <p>{concept.context ?? concept.challenge}</p>
          </Chapter>
          <Chapter id="challenge" number="02" title="Challenge">
            <p>{concept.challenge}</p>
          </Chapter>
          <Chapter id="insight" number="03" title="Insight">
            <p className="dossier-lead">{concept.insight}</p>
            {concept.pullQuote && (
              <blockquote className="dossier-pullquote">
                “{concept.pullQuote}”
              </blockquote>
            )}
          </Chapter>
          <Chapter id="strategy" number="04" title="Strategy">
            <p>{concept.strategy}</p>
          </Chapter>
          <Chapter id="execution" number="05" title="Execution">
            <ol className="execution-list">
              {concept.execution.map((item, index) => (
                <li key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </li>
              ))}
            </ol>
          </Chapter>
          <Chapter id="evidence" number="06" title="Evidence">
            <p className="dossier-evidence-intro">
              {isIllustrative
                ? "These are proposed measures and deliverables, not achieved campaign results."
                : "The following measures are included only where there is evidence and permission to share them."}
            </p>
            <div className="evidence-grid">
              {concept.results.map((result) => (
                <article className="evidence-card" key={result.label}>
                  <span>{result.label}</span>
                  <strong>{result.value}</strong>
                  <p>{result.note}</p>
                </article>
              ))}
            </div>
            {concept.evidenceNote && (
              <p className="evidence-note">{concept.evidenceNote}</p>
            )}
            {concept.contribution && (
              <p className="contribution-note">
                <strong>My contribution:</strong>
                {concept.contribution}
              </p>
            )}
          </Chapter>
          <Chapter id="reflection" number="07" title="Reflection">
            <p>{concept.reflection}</p>
          </Chapter>
          {concept.gallery && concept.gallery.length > 0 && (
            <div
              className="dossier-gallery"
              aria-label="Additional visual evidence"
            >
              {concept.gallery.map((image) => (
                <figure key={image.src}>
                  <div className="dossier-gallery__image">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 700px) 100vw, 48vw"
                    />
                  </div>
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
      <footer className="dossier-next">
        <p className="eyebrow">Continue through the archive</p>
        {nextConcept ? (
          <TransitionLink
            href={`/concepts/${nextConcept.slug}`}
            className="dossier-next__link"
          >
            <span>Next file / {nextConcept.number}</span>
            <strong>{nextConcept.title}</strong>
            <i aria-hidden="true"> </i>↗
          </TransitionLink>
        ) : (
          <TransitionLink href="/concepts" className="dossier-next__link">
            <span>Return to the archive</span>
            <strong>All concepts</strong>
            <i aria-hidden="true"> </i>↗
          </TransitionLink>
        )}
      </footer>
    </main>
  );
}
