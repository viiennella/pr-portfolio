"use client";
import { useRef } from "react";
import type { ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}
export function ArticleMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const scope = root.current;
        if (!scope) return;
        gsap.utils
          .toArray<HTMLElement>("[data-article-image]", scope)
          .forEach((element) => {
            gsap.fromTo(
              element,

              { clipPath: "inset(8% 4% 8% 4%)", y: 24 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                y: 0,
                duration: 1,
                ease: "power4.out",
                scrollTrigger: {
                  trigger: element,
                  start: "top 86%",
                  once: true,
                },
              },
            );
          });
        gsap.utils
          .toArray<HTMLElement>("[data-article-quote]", scope)
          .forEach((element) => {
            gsap.fromTo(
              element,
              { autoAlpha: 0, x: 28 },
              {
                autoAlpha: 1,
                x: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: element,
                  start: "top 84%",
                  once: true,
                },
              },
            );
          });
      });
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <div className="article-motion" ref={root}>
      {children}
    </div>
  );
}
