"use client";
import { useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger, useGSAP);
const chapters = [
  {
    number: "01",
    label: "Relevance",
    title: "Start with the question people are already carrying.",
    copy: "A story becomes useful when it connects what an organisation wants to say with something the public has a reason to understand.",
    note: "THE FIRST EDIT / FIND THE PUBLIC REASON",
  },
  {
    number: "02",
    label: "Relationships",
    title: "Trust is not a mailing list.",
    copy: "It is the accumulated result of preparation, context and respect for the other person's work. The introduction should make sense to both sides.",
    note: "THE SECOND EDIT / BUILD THE CONTEXT",
  },
  {
    number: "03",
    label: "Reputation",
    title: "Visibility is a moment. Reputation is the pattern people remember.",
    copy: "Communication has to agree with behaviour, especially when the conversation becomes difficult. The story cannot promise what the organisation will not do.",
    note: "THE THIRD EDIT / MAKE THE STORY ANSWERABLE",
  },
];
export function AttentionEdit() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const section = sectionRef.current;
      const frame = frameRef.current;
      if (!section || !frame) return;
      const media = gsap.matchMedia();
      media.add(
        "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
        () => {
          const panels = gsap.utils.toArray<HTMLElement>(
            "[data-edit-panel]",
            frame,
          );
          const bars = gsap.utils.toArray<HTMLElement>(
            "[data-edit-progress]",
            frame,
          );
          if (panels.length !== 3) return;
          // Only overlap the panels when the pinned desktop sequence is active.
          // Without JS, on touch screens, and with reduced motion, they remain stacked.
          frame.classList.add("attention-edit__frame--pinned");
          gsap.set(panels.slice(1), { autoAlpha: 0, yPercent: 9 });
          gsap.set(bars, { scaleX: 0.12, transformOrigin: "left center" });
          gsap.set(bars[0], { scaleX: 1 });
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              pin: frame,
              start: "top top",
              end: "+=230%",
              scrub: 0.8,
              pinSpacing: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
          for (let index = 1; index < panels.length; index += 1) {
            timeline
              .to(
                panels[index - 1],
                { autoAlpha: 0, yPercent: -7, duration: 0.82, ease: "none" },
                index - 1,
              )
              .to(
                panels[index],
                { autoAlpha: 1, yPercent: 0, duration: 0.82, ease: "none" },
                index - 1 + 0.12,
              )
              .to(
                bars[index - 1],
                { scaleX: 0.12, duration: 0.7, ease: "none" },
                index - 1,
              )
              .to(
                bars[index],
                { scaleX: 1, duration: 0.7, ease: "none" },
                index - 1 + 0.12,
              );
          }
          return () => {
            timeline.scrollTrigger?.kill();
            frame.classList.remove("attention-edit__frame--pinned");
          };
        },
      );
      return () => media.revert();
    },
    { scope: sectionRef },
  );
  return (
    <section
      ref={sectionRef}
      className="attention-edit"
      aria-labelledby="attention-title"
    >
      <div className="attention-edit__frame" ref={frameRef}>
        <div className="attention-edit__top site-container">
          <p className="eyebrow">02 / The Attention Edit</p>
          <p className="folio">A THREE-PART WORKING METHOD</p>
        </div>
        <div className="attention-edit__stage site-container">
          {chapters.map((chapter, index) => (
            <article
              className="attention-panel"
              data-edit-panel
              key={chapter.number}
              aria-labelledby={index === 0 ? "attention-title" : undefined}
            >
              <div className="attention-panel__number display-blackletter">
                {chapter.number}
              </div>
              <div className="attention-panel__copy">
                <p className="eyebrow">{chapter.note}</p>
                <p className="attention-panel__label">{chapter.label}</p>
                <h2
                  id={index === 0 ? "attention-title" : undefined}
                  className="display-
editorial"
                >
                  {chapter.title}
                </h2>
                <p className="attention-panel__body editorial-serif">
                  {chapter.copy}
                </p>
              </div>
              <div className="attention-panel__folio folio">
                THE SIGNAL EDITION / {chapter.number}
              </div>
            </article>
          ))}
        </div>
        <div
          className="attention-edit__progress site-container"
          aria-hidden="true"
        >
          {chapters.map((chapter) => (
            <span
              className="attention-edit__progress-item"
              key={chapter.number}
            >
              <span className="attention-edit__progress-track">
                <span data-edit-progress />
              </span>
              <span>
                {chapter.number} / {chapter.label}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
