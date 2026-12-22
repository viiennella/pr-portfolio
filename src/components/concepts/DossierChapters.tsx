"use client";
import { useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}
type Chapter = { id: string; label: string };
export function DossierChapters({ chapters }: { chapters: Chapter[] }) {
  const [activeId, setActiveId] = useState(chapters[0]?.id ?? "");
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const root = document.querySelector("[data-dossier-root]");
      if (!root) return;
      root
        .querySelectorAll<HTMLElement>("[data-dossier-reveal]")
        .forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.72,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 86%",
                once: true,
              },
            },
          );
        });
    });
    return () => media.revert();
  });
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    chapters.forEach((chapter) => {
      const element = document.getElementById(chapter.id);
      if (!element) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(chapter.id);
        },
        { rootMargin: "-28% 0px -58% 0px", threshold: 0 },
      );
      observer.observe(element);
      cleanups.push(() => observer.disconnect());
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [chapters]);
  return (
    <nav className="dossier-rail" aria-label="On this dossier">
      <p className="dossier-rail__label">In this file</p>
      <ol>
        {chapters.map((chapter, index) => (
          <li
            key={chapter.id}
            className={activeId === chapter.id ? "is-active" : ""}
          >
            <a
              href={`#${chapter.id}`}
              aria-current={activeId === chapter.id ? "location" : undefined}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {chapter.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
