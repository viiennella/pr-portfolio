"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { CaseStudy } from "@/data/case-studies";

const filters = ["All", "PR", "Launches", "Crisis", "Social Media"] as const;
type Filter = (typeof filters)[number];

function matches(study: CaseStudy, filter: Filter) {
  if (filter === "All") return true;
  const text = [study.sector, ...study.services].join(" ").toLowerCase();
  const isLaunch = text.includes("launch");
  const isCrisis = text.includes("reputation") || text.includes("issues");
  const isSocial = text.includes("social media");
  if (filter === "PR") return !isLaunch && !isCrisis && !isSocial;
  if (filter === "Launches") return isLaunch;
  if (filter === "Crisis") return isCrisis;
  return isSocial;
}

export function WorkArchive({ studies }: { studies: CaseStudy[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = useMemo(() => studies.filter((study) => matches(study, filter)), [studies, filter]);

  return (
    <section className="work-archive section-wrap" aria-label="Case study archive">
      <div className="archive-filters" role="group" aria-label="Filter case studies">
        {filters.map((item) => (
          <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
            {item}
          </button>
        ))}
      </div>
      <p className="archive-count" aria-live="polite">{visible.length} {visible.length === 1 ? "study" : "studies"} / {filter}</p>
      <div className="archive-grid">
        {visible.map((study, index) => (
          <article className="archive-card" key={study.slug}>
            <Link href={`/work/${study.slug}`}>
              <div className="archive-card__visual" aria-hidden="true">
                <span>CASE FILE / {String(index + 1).padStart(2, "0")}</span>
                <span>{study.sector}</span>
              </div>
              <div className="archive-card__meta">
                <span>{study.sector}</span>
                <span>{study.status === "verified" ? "VERIFIED WORK" : "ILLUSTRATIVE STUDY"}</span>
              </div>
              <h2>{study.title}</h2>
              <p>{study.deck}</p>
              <span className="text-link">Open case study ↗</span>
            </Link>
          </article>
        ))}
      </div>
      {visible.length === 0 && <p className="archive-empty">There are no studies in this category yet. New work will appear here when it is ready to share.</p>}
    </section>
  );
}
