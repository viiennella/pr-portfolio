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
  tone,
  children,
}: {
  id: string;
  number: string;
  title: string;
  tone?: "default" | "highlight" | "evidence";
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`dossier-chapter${tone ? ` dossier-chapter--${tone}` : ""}`}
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
    <EditorialReveal immediate className="editorial-page editorial-page--banded">
      {/* High-contrast deep-ink dossier cover */}
      <section className="band band--ink dossier-cover-band">
        <div className="site-container">
          <header className="dossier-cover dossier-cover--on-dark">
            <div className="folio-line folio-line--on-dark" data-reveal-fade data-reveal-hero>
              <TransitionLink href="/concepts" className="parent-back-link parent-back-link--on-dark">
                ← All Studies
              </TransitionLink>
              <span>Study {concept.number} · {concept.sector}</span>
              <span>{concept.year}</span>
            </div>

            <div className="dossier-cover__grid">
              <div className="dossier-cover__heading">
                <p className="eyebrow eyebrow--on-dark" data-reveal-fade data-reveal-hero>
                  {concept.clientLabel}
                </p>
                <h1>
                  <span className="line-mask">
                    <span data-reveal-line data-reveal-hero>
                      {concept.title}
                    </span>
                  </span>
                </h1>
                <p className="dossier-cover__deck dossier-cover__deck--on-dark" data-reveal-fade data-reveal-hero>
                  {concept.deck}
                </p>
                <div className="dossier-cover__meta dossier-cover__meta--on-dark" data-reveal-fade data-reveal-hero>
                  <span>{concept.services.join(" · ")}</span>
                  <span className="evidence-stamp evidence-stamp--on-dark">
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
                      sizes="(max-width: 1023px) 92vw, 520px"
                    />
                  </div>
                  <figcaption className="dossier-cover__caption" data-reveal-fade data-reveal-hero>
                    FIG. {concept.number} · {concept.coverAlt}
                  </figcaption>
                </figure>
              ) : null}
            </div>
          </header>
        </div>
      </section>

      {/* Reading body on warm ivory with contrasting Insight & Evidence bands */}
      <section className="band band--paper">
        <div className="site-container" data-dossier-root>
          <div className="dossier-body">
            <DossierChapters chapters={chapters} />
            <div className="dossier-chapters-col">
              <Chapter id="context" number="01" title="Context">
                <p>{concept.context ?? concept.challenge}</p>
              </Chapter>
              <Chapter id="challenge" number="02" title="Challenge">
                <p>{concept.challenge}</p>
              </Chapter>
              <Chapter id="insight" number="03" title="Insight" tone="highlight">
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
              <Chapter id="evidence" number="06" title="Evidence" tone="evidence">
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
        </div>
      </section>

      {/* Bottom companion navigation band on crisp white */}
      <section className="band band--white band--tight">
        <div className="site-container">
          <footer className="dossier-next dossier-next--split">
            <div>
              <p className="eyebrow">Archive navigation</p>
              <TransitionLink href="/concepts" className="text-link dossier-next__index-link">
                <span>← All Studies</span>
              </TransitionLink>
            </div>
            {nextConcept ? (
              <TransitionLink
                href={`/concepts/${nextConcept.slug}`}
                className="dossier-next__link"
              >
                <span>Next study · {nextConcept.number}</span>
                <strong>{nextConcept.title}</strong>
                <span className="cta-arrow" aria-hidden="true">
                  ↗
                </span>
              </TransitionLink>
            ) : null}
          </footer>
        </div>
      </section>
    </EditorialReveal>
  );
}
