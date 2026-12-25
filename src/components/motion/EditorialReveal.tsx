"use client";
import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { DURATION, GSAP_EASE } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  children: ReactNode;
  className?: string;
  /** When true, waits for preloader entry-complete or route transition reveal instead of ScrollTrigger */
  immediate?: boolean;
};

/**
 * Shared harmonic reveal scope for editorial pages.
 * Targets:
 *  - [data-reveal-line]  masked vertical serif/sans line rise (inside overflow:hidden wrapper)
 *  - [data-reveal-rule]  hairline horizontal rule draw (scaleX 0 -> 1)
 *  - [data-reveal-plate] compact editorial image clip-path reveal
 *  - [data-reveal-fade]  quiet fade + micro lift for eyebrows, decks, metadata
 */
export function EditorialReveal({
  children,
  className,
  immediate = false,
}: Props) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = scopeRef.current;
      if (!scope) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const playImmediate = () => {
          const tl = gsap.timeline({ defaults: { overwrite: "auto" } });
          const rules = scope.querySelectorAll<HTMLElement>(
            "[data-reveal-rule][data-reveal-hero]",
          );
          const lines = scope.querySelectorAll<HTMLElement>(
            "[data-reveal-line][data-reveal-hero]",
          );
          const fades = scope.querySelectorAll<HTMLElement>(
            "[data-reveal-fade][data-reveal-hero]",
          );
          const plates = scope.querySelectorAll<HTMLElement>(
            "[data-reveal-plate][data-reveal-hero]",
          );

          if (rules.length) {
            tl.fromTo(
              rules,
              { scaleX: 0, transformOrigin: "left center" },
              {
                scaleX: 1,
                duration: DURATION.rule,
                ease: GSAP_EASE.editorial,
                stagger: 0.08,
              },
              0,
            );
          }
          if (lines.length) {
            tl.fromTo(
              lines,
              { yPercent: 108, autoAlpha: 0.85 },
              {
                yPercent: 0,
                autoAlpha: 1,
                duration: DURATION.reveal,
                ease: GSAP_EASE.editorial,
                stagger: DURATION.stagger,
              },
              0.04,
            );
          }
          if (fades.length) {
            tl.fromTo(
              fades,
              { y: 18, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.78,
                ease: GSAP_EASE.fine,
                stagger: 0.055,
              },
              0.18,
            );
          }
          if (plates.length) {
            tl.fromTo(
              plates,
              { clipPath: "inset(100% 0% 0% 0%)", scale: 1.06 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                duration: DURATION.plate,
                ease: GSAP_EASE.editorialInOut,
                stagger: 0.1,
              },
              0.16,
            );
          }
        };

        let onReady: (() => void) | null = null;
        if (immediate) {
          const isPreloaderDone =
            document.documentElement.dataset.entryComplete === "true" ||
            document.documentElement.classList.contains("skip-preloader");
          const isTransitioning =
            document.documentElement.dataset.routeTransition === "true";

          if (isTransitioning) {
            onReady = () => playImmediate();
            window.addEventListener("signal:page-reveal", onReady, {
              once: true,
            });
          } else if (isPreloaderDone) {
            playImmediate();
          } else {
            onReady = () => playImmediate();
            window.addEventListener("signal:entry-complete", onReady, {
              once: true,
            });
          }
        }

        // Scroll-triggered reveals for everything not marked [data-reveal-hero]
        scope
          .querySelectorAll<HTMLElement>("[data-reveal-rule]:not([data-reveal-hero])")
          .forEach((el) => {
            gsap.fromTo(
              el,
              { scaleX: 0, transformOrigin: "left center" },
              {
                scaleX: 1,
                duration: DURATION.rule,
                ease: GSAP_EASE.editorial,
                scrollTrigger: { trigger: el, start: "top 90%", once: true },
              },
            );
          });

        scope
          .querySelectorAll<HTMLElement>("[data-reveal-line]:not([data-reveal-hero])")
          .forEach((el) => {
            gsap.fromTo(
              el,
              { yPercent: 106, autoAlpha: 0.8 },
              {
                yPercent: 0,
                autoAlpha: 1,
                duration: 0.96,
                ease: GSAP_EASE.editorial,
                scrollTrigger: { trigger: el, start: "top 89%", once: true },
              },
            );
          });

        scope
          .querySelectorAll<HTMLElement>("[data-reveal-plate]:not([data-reveal-hero])")
          .forEach((el) => {
            gsap.fromTo(
              el,
              { clipPath: "inset(12% 0% 0% 0%)", y: 20 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                y: 0,
                duration: 1.04,
                ease: GSAP_EASE.editorial,
                scrollTrigger: { trigger: el, start: "top 87%", once: true },
              },
            );
          });

        scope
          .querySelectorAll<HTMLElement>("[data-reveal-fade]:not([data-reveal-hero])")
          .forEach((el) => {
            gsap.fromTo(
              el,
              { y: 18, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.78,
                ease: GSAP_EASE.fine,
                scrollTrigger: { trigger: el, start: "top 89%", once: true },
              },
            );
          });

        return () => {
          if (onReady) {
            window.removeEventListener("signal:entry-complete", onReady);
            window.removeEventListener("signal:page-reveal", onReady);
          }
        };
      });

      return () => media.revert();
    },
    { scope: scopeRef },
  );

  return (
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}
