"use client";
import { useRef } from "react";
import type { ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { GSAP_EASE } from "@/lib/motion";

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
            const fromVars = { clipPath: "inset(8% 3% 8% 3%)", y: 22 };
            gsap.set(element, fromVars);
            const play = () =>
              gsap.to(element, {
                clipPath: "inset(0% 0% 0% 0%)",
                y: 0,
                duration: 0.92,
                ease: GSAP_EASE.editorial,
                overwrite: "auto",
              });
            const reset = () => {
              gsap.killTweensOf(element);
              gsap.set(element, fromVars);
            };
            ScrollTrigger.create({
              trigger: element,
              start: "top 88%",
              end: "bottom 8%",
              invalidateOnRefresh: true,
              onEnter: play,
              onEnterBack: play,
              onLeave: reset,
              onLeaveBack: reset,
            });
          });

        gsap.utils
          .toArray<HTMLElement>("[data-article-quote]", scope)
          .forEach((element) => {
            const fromVars = { autoAlpha: 0, x: 24 };
            gsap.set(element, fromVars);
            const play = () =>
              gsap.to(element, {
                autoAlpha: 1,
                x: 0,
                duration: 0.78,
                ease: GSAP_EASE.fine,
                overwrite: "auto",
              });
            const reset = () => {
              gsap.killTweensOf(element);
              gsap.set(element, fromVars);
            };
            ScrollTrigger.create({
              trigger: element,
              start: "top 88%",
              end: "bottom 8%",
              invalidateOnRefresh: true,
              onEnter: play,
              onEnterBack: play,
              onLeave: reset,
              onLeaveBack: reset,
            });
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
