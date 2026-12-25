import Image from "next/image";
import type { ReactNode } from "react";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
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
    <EditorialReveal immediate className="editorial-page">
      <div className="site-container" data-dossier-root>
        <header className="dossier-cover">
          <div className="folio-line" data-reveal-fade data-reveal-hero>
            <span>STUDY / {concept.number}</span>
            <span>{concept.sector}</span>
            <span>{concept.year}</span>
          </div>

          <div className="dossier-cover__heading">
            <p className="eyebrow" data-reveal-fade data-reveal-hero>
              {concept.clientLabel}
            </p>
            <h1>
              <span className="line-mask">
                <span data-reveal-line data-reveal-hero>
                  {concept.title}
                </span>
              </span>
            </h1>
            <p className="dossier-cover__deck" data-reveal-fade data-reveal-hero>
              {concept.deck}
            </p>
            <div className="dossier-cover__meta" data-reveal-fade data-reveal-hero>
              <span>{concept.services.join(" / ")}</span>
              <span className="evidence-stamp">
                {isIllustrative
                  ? "Illustrative study — not client work"
                  : concept.status === "verified"
                    ? "Verified work"
                    : "Self-initiated work"}
              </span>
            </div>
          </div>

          {concept.coverImage ? (
            <figure className="dossier-cover__figure">
              <div
                className="editorial-plate dossier-cover__image"
                data-reveal-plate
                data-reveal-hero
              >
                <Image
                  src={concept.coverImage}
                  alt={concept.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 900px) 92vw, 780px"
                />
              </div>
              <figcaption data-reveal-fade data-reveal-hero>
                FIG. {concept.number} / {concept.coverAlt}
              </figcaption>
            </figure>
          ) : null}
        </header>

        <div className="dossier-body">
          <DossierChapters chapters={chapters} />
          <div>
            <Chapter id="context" number="01" title="Context">
              <p>{concept.context ?? concept.challenge}</p>
            </Chapter>
            <Chapter id="challenge" number="02" title="Challenge">
              <p>{concept.challenge}</p>
            </Chapter>
            <Chapter id="insight" number="03" title="Insight">
              <p className="dossier-lead">{concept.insight}</p>
              {concept.pullQuote ? (
                <blockquote className="dossier-pullquote">
                  “{concept.pullQuote}”
                </blockquote>
              ) : null}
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
                  : "Measures are included only where there is evidence and permission to share them."}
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
              {concept.evidenceNote ? (
                <p className="evidence-note">{concept.evidenceNote}</p>
              ) : null}
              {concept.contribution ? (
                <p className="contribution-note">
                  <strong>Scope:</strong> {concept.contribution}
                </p>
              ) : null}
            </Chapter>
            <Chapter id="reflection" number="07" title="Reflection">
              <p>{concept.reflection}</p>
            </Chapter>
          </div>
        </div>

        <footer className="dossier-next">
          <p className="eyebrow">Continue through the archive</p>
          {nextConcept ? (
            <TransitionLink
              href={`/concepts/${nextConcept.slug}`}
              className="dossier-next__link"
            >
              <span>Next study / {nextConcept.number}</span>
              <strong>{nextConcept.title}</strong>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </TransitionLink>
          ) : (
            <TransitionLink href="/concepts" className="dossier-next__link">
              <span>Return to archive</span>
              <strong>All studies</strong>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </TransitionLink>
          )}
        </footer>
      </div>
    </EditorialReveal>
  );
}
