"use client";

import { useEffect, useState } from "react";

const chapters = [
  { id: "home-hero", label: "Opening" },
  { id: "point-of-view", label: "The premise" },
  { id: "work", label: "Selected work" },
  { id: "practice", label: "Practice" },
  { id: "approach", label: "Point of view" },
  { id: "contact", label: "Conversation" },
] as const;

export function HomeSectionRail() {
  const [active, setActive] = useState<string>(chapters[0].id);

  useEffect(() => {
    const elements = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((element): element is HTMLElement => Boolean(element));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const candidates = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (candidates[0]) setActive(candidates[0].target.id);
      },
      { rootMargin: "-18% 0px -58% 0px", threshold: [0, 0.1, 0.3, 0.55] },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="home-section-rail" aria-label="Homepage section navigation">
      <span className="home-section-rail__active">
        {chapters.find((chapter) => chapter.id === active)?.label ?? "Opening"}
      </span>
      <div className="home-section-rail__links">
        {chapters.map((chapter, index) => {
          const isActive = active === chapter.id;
          return (
            <a
              href={`#${chapter.id}`}
              key={chapter.id}
              aria-current={isActive ? "location" : undefined}
              className={isActive ? "is-active" : ""}
              aria-label={`${String(index + 1).padStart(2, "0")} / ${chapter.label}`}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <i aria-hidden="true" />
            </a>
          );
        })}
      </div>
      <a className="home-section-rail__top" href="#top">Top ↑</a>
    </nav>
  );
}
