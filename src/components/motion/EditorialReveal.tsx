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
 * - [data-reveal-hero] elements animate once on entry / route reveal.
 * - All other scroll-triggered elements replay cleanly whenever scrolled
 *   completely out of view and re-entered (bidirectional without flicker).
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
              0.16,
            );
          }
          if (plates.length) {
            tl.fromTo(
              plates,
              { clipPath: "inset(100% 0% 0% 0%)", scale: 1.05 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                duration: DURATION.plate,
                ease: GSAP_EASE.editorialInOut,
                stagger: 0.09,
              },
              0.14,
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

        // Helper for quiet bidirectional ScrollTrigger replay (no flicker inside band)
        const bindReplay = (
          el: HTMLElement,
          fromVars: gsap.TweenVars,
          toVars: gsap.TweenVars,
          start = "top 88%",
          end = "bottom 8%",
        ) => {
          gsap.set(el, fromVars);
          const play = () =>
            gsap.to(el, {
              ...toVars,
              overwrite: "auto",
            });
          const reset = () => {
            gsap.killTweensOf(el);
            gsap.set(el, fromVars);
          };

          ScrollTrigger.create({
            trigger: el,
            start,
            end,
            invalidateOnRefresh: true,
            onEnter: play,
            onEnterBack: play,
            onLeave: reset,
            onLeaveBack: reset,
          });
        };

        scope
          .querySelectorAll<HTMLElement>(
            "[data-reveal-rule]:not([data-reveal-hero])",
          )
          .forEach((el) => {
            bindReplay(
              el,
              { scaleX: 0, transformOrigin: "left center" },
              { scaleX: 1, duration: DURATION.rule, ease: GSAP_EASE.editorial },
              "top 92%",
              "bottom 4%",
            );
          });

        scope
          .querySelectorAll<HTMLElement>(
            "[data-reveal-line]:not([data-reveal-hero])",
          )
          .forEach((el) => {
            bindReplay(
              el,
              { yPercent: 106, autoAlpha: 0.72 },
              {
                yPercent: 0,
                autoAlpha: 1,
                duration: 0.92,
                ease: GSAP_EASE.editorial,
              },
              "top 90%",
              "bottom 6%",
            );
          });

        scope
          .querySelectorAll<HTMLElement>(
            "[data-reveal-plate]:not([data-reveal-hero])",
          )
          .forEach((el) => {
            bindReplay(
              el,
              { clipPath: "inset(10% 0% 0% 0%)", y: 20 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                y: 0,
                duration: 0.96,
                ease: GSAP_EASE.editorial,
              },
              "top 88%",
              "bottom 8%",
            );
          });

        scope
          .querySelectorAll<HTMLElement>(
            "[data-reveal-fade]:not([data-reveal-hero])",
          )
          .forEach((el) => {
            bindReplay(
              el,
              { y: 20, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.76, ease: GSAP_EASE.fine },
              "top 90%",
              "bottom 6%",
            );
          });

        const onRefresh = () => ScrollTrigger.refresh();
        window.addEventListener("signal:layout-refresh", onRefresh);

        return () => {
          window.removeEventListener("signal:layout-refresh", onRefresh);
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
