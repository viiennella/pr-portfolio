"use client";
import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { createReplayTrigger, DURATION, GSAP_EASE } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  children: ReactNode;
  className?: string;
  /** When true, hero opening waits for preloader entry-complete or Folio Turn page-reveal */
  immediate?: boolean;
};

/**
 * Unified editorial reveal scope used across every route.
 * - Initial entry animates [data-reveal-hero] elements once the preloader or Folio Turn clears.
 * - ALL elements — including the homepage hero and every page heading — register with the same
 *   dual-boundary hysteresis ScrollTrigger so they replay cleanly in both scroll directions
 *   without flickering or snapping while visible.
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
        const cleanups: Array<() => void> = [];

        const ruleSpec = {
          fromVars: { scaleX: 0, transformOrigin: "left center" },
          toVars: {
            scaleX: 1,
            duration: DURATION.rule,
            ease: GSAP_EASE.editorial,
          },
        };

        const lineSpec = {
          fromVars: { yPercent: 108, autoAlpha: 0.72 },
          toVars: {
            yPercent: 0,
            autoAlpha: 1,
            duration: DURATION.reveal,
            ease: GSAP_EASE.editorial,
          },
        };

        const plateSpec = {
          fromVars: { clipPath: "inset(12% 0% 0% 0%)", scale: 1.04 },
          toVars: {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: DURATION.plate,
            ease: GSAP_EASE.editorialInOut,
          },
        };

        const fadeSpec = {
          fromVars: { y: 20, autoAlpha: 0 },
          toVars: {
            y: 0,
            autoAlpha: 1,
            duration: DURATION.fade,
            ease: GSAP_EASE.fine,
          },
        };

        const heroRules = scope.querySelectorAll<HTMLElement>(
          "[data-reveal-rule][data-reveal-hero]",
        );
        const heroLines = scope.querySelectorAll<HTMLElement>(
          "[data-reveal-line][data-reveal-hero]",
        );
        const heroFades = scope.querySelectorAll<HTMLElement>(
          "[data-reveal-fade][data-reveal-hero]",
        );
        const heroPlates = scope.querySelectorAll<HTMLElement>(
          "[data-reveal-plate][data-reveal-hero]",
        );

        let heroReplayBound = false;
        const bindHeroReplay = () => {
          if (heroReplayBound) return;
          heroReplayBound = true;
          heroRules.forEach((el) =>
            cleanups.push(
              createReplayTrigger(el, { ...ruleSpec, deferInitialSet: true }),
            ),
          );
          heroLines.forEach((el) =>
            cleanups.push(
              createReplayTrigger(el, { ...lineSpec, deferInitialSet: true }),
            ),
          );
          heroFades.forEach((el) =>
            cleanups.push(
              createReplayTrigger(el, { ...fadeSpec, deferInitialSet: true }),
            ),
          );
          heroPlates.forEach((el) =>
            cleanups.push(
              createReplayTrigger(el, { ...plateSpec, deferInitialSet: true }),
            ),
          );
          ScrollTrigger.refresh();
        };

        const playImmediate = () => {
          const tl = gsap.timeline({
            defaults: { overwrite: "auto" },
            onComplete: bindHeroReplay,
          });

          if (heroRules.length) {
            tl.fromTo(
              heroRules,
              ruleSpec.fromVars,
              {
                ...ruleSpec.toVars,
                stagger: 0.08,
              },
              0,
            );
          }
          if (heroLines.length) {
            tl.fromTo(
              heroLines,
              lineSpec.fromVars,
              {
                ...lineSpec.toVars,
                stagger: DURATION.stagger,
              },
              0.04,
            );
          }
          if (heroFades.length) {
            tl.fromTo(
              heroFades,
              fadeSpec.fromVars,
              {
                ...fadeSpec.toVars,
                stagger: 0.055,
              },
              0.16,
            );
          }
          if (heroPlates.length) {
            tl.fromTo(
              heroPlates,
              plateSpec.fromVars,
              {
                ...plateSpec.toVars,
                stagger: 0.08,
              },
              0.12,
            );
          }

          if (
            !heroRules.length &&
            !heroLines.length &&
            !heroFades.length &&
            !heroPlates.length
          ) {
            bindHeroReplay();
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
        } else {
          bindHeroReplay();
        }

        // All non-hero elements across every page share the exact same unified replay lifecycle
        scope
          .querySelectorAll<HTMLElement>(
            "[data-reveal-rule]:not([data-reveal-hero])",
          )
          .forEach((el) => cleanups.push(createReplayTrigger(el, ruleSpec)));

        scope
          .querySelectorAll<HTMLElement>(
            "[data-reveal-line]:not([data-reveal-hero])",
          )
          .forEach((el) => cleanups.push(createReplayTrigger(el, lineSpec)));

        scope
          .querySelectorAll<HTMLElement>(
            "[data-reveal-plate]:not([data-reveal-hero])",
          )
          .forEach((el) => cleanups.push(createReplayTrigger(el, plateSpec)));

        scope
          .querySelectorAll<HTMLElement>(
            "[data-reveal-fade]:not([data-reveal-hero])",
          )
          .forEach((el) => cleanups.push(createReplayTrigger(el, fadeSpec)));

        const onRefresh = () => ScrollTrigger.refresh();
        window.addEventListener("signal:layout-refresh", onRefresh);

        return () => {
          cleanups.forEach((fn) => fn());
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
