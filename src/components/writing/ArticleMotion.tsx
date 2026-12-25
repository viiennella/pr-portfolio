"use client";
import { useRef } from "react";
import type { ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { createReplayTrigger, DURATION, GSAP_EASE } from "@/lib/motion";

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

        const cleanups: Array<() => void> = [];

        gsap.utils
          .toArray<HTMLElement>("[data-article-image]", scope)
          .forEach((element) => {
            // Clip-path ONLY; clear to "none" once settled so child <img> hover never flickers
            cleanups.push(
              createReplayTrigger(element, {
                fromVars: { clipPath: "inset(10% 0% 0% 0%)" },
                toVars: {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: DURATION.plate,
                  ease: GSAP_EASE.editorialInOut,
                },
                restVars: { clipPath: "none" },
              }),
            );
          });

        gsap.utils
          .toArray<HTMLElement>("[data-article-quote]", scope)
          .forEach((element) => {
            cleanups.push(
              createReplayTrigger(element, {
                fromVars: { autoAlpha: 0, x: 20 },
                toVars: {
                  autoAlpha: 1,
                  x: 0,
                  duration: DURATION.fade,
                  ease: GSAP_EASE.fine,
                },
              }),
            );
          });

        const onRefresh = () => ScrollTrigger.refresh();
        window.addEventListener("signal:layout-refresh", onRefresh);

        return () => {
          cleanups.forEach((fn) => fn());
          window.removeEventListener("signal:layout-refresh", onRefresh);
        };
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
