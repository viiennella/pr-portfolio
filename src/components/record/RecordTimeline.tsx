"use client";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import type { RecordEntry } from "@/types/content";
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}
type Props = { entries: RecordEntry[] };
const chapterLabel: Record<RecordEntry["category"], string> = {
  experience: "Experience",
  education: "Education",
  speaking: "Speaking",
  recognition: "Recognition",
  independent: "Independent work",
};
export function RecordTimeline({ entries }: Props) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 900px)",
        () => {
          const path =
            root.current?.querySelector<SVGPathElement>(".record-line__path");
          if (!path) return;
          const length = path.getTotalLength();
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
          gsap.to(path, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top 78%",
              end: "bottom 82%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });
        },
      );
      return () => media.revert();
    },
    { scope: root, dependencies: [entries.length], revertOnUpdate: true },
  );
  return (
    <section
      className="record-timeline"
      ref={root}
      aria-label="Experience and education chronology"
    >
      <svg
        className="record-line"
        viewBox="0 0 8 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path className="record-line__track" d="M4 0 V1000" />
        <path className="record-line__path" d="M4 0 V1000" />
      </svg>
      {entries.length === 0 ? (
        <div className="record-empty">
          <p className="eyebrow">The record / Under review</p>
          <h2>A record should be precise.</h2>
          <p>
            This chronology is being assembled from verified experience,
            education and independent work. It will be updated as entries are
            confirmed.
          </p>
          <a className="text-link" href="/contact">
            Request a conversation{" "}
          </a>
          ↗
        </div>
      ) : (
        <ol className="record-list">
          {entries.map((entry, index) => (
            <li className="record-entry" key={entry.id}>
              <div className="record-entry__year">
                <span className="record-entry__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{entry.period}</span>
              </div>
              <div className="record-entry__body">
                <p className="eyebrow">{chapterLabel[entry.category]}</p>
                <h3>{entry.role}</h3>
                <p className="record-entry__organisation">
                  {entry.organisation}
                </p>
                <details className="record-entry__details">
                  <summary>
                    Read the entry <span aria-hidden="true">＋</span>
                  </summary>
                  <p>{entry.description}</p>
                </details>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
