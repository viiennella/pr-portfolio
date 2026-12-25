"use client";
import { useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { createReplayTrigger, DURATION, GSAP_EASE } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  children: ReactNode;
  className?: string;
  /** When true, hero opening coordinates with preloader entry-complete or route transition */
  immediate?: boolean;
};

/**
 * Unified editorial reveal scope used across every route.
 * - Keyed on `pathname` inside useGSAP so route re-entry (including back/forward or
 *   Next.js router cache restoration) never retains stale opacity:0 or clipped styles.
 * - Primes heroes ONLY when actively waiting for preloader exit or route transition
 *   `covering` phase; if `revealing` or idle, plays immediately so hero text can NEVER vanish.
 * - Plates clear `clipPath: "none"` upon resting so Chromium GPU layers never flicker on scroll/hover.
 */
export function EditorialReveal({
  children,
  className,
  immediate = false,
}: Props) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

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
          restVars: { clearProps: "transform,transformOrigin" },
          ownedProps: "transform,transformOrigin",
        };

        const lineSpec = {
          fromVars: { yPercent: 128, autoAlpha: 0 },
          toVars: {
            yPercent: 0,
            autoAlpha: 1,
            duration: DURATION.reveal,
            ease: GSAP_EASE.editorial,
          },
          restVars: { clearProps: "transform,opacity,visibility" },
          ownedProps: "transform,opacity,visibility",
        };

        const plateSpec = {
          fromVars: { clipPath: "inset(10% 0% 0% 0%)" },
          toVars: {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: DURATION.plate,
            ease: GSAP_EASE.editorialInOut,
          },
          // Clear clipPath once revealed so resting GPU image layer stays crisp & flicker-free
          restVars: { clipPath: "none" },
          ownedProps: "clipPath",
        };

        const fadeSpec = {
          fromVars: { y: 20, autoAlpha: 0 },
          toVars: {
            y: 0,
            autoAlpha: 1,
            duration: DURATION.fade,
            ease: GSAP_EASE.fine,
          },
          restVars: { clearProps: "transform,opacity,visibility" },
          ownedProps: "transform,opacity,visibility",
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

        let heroPlayed = false;
        let heroReplayBound = false;
        let heroTl: gsap.core.Timeline | null = null;

        const restoreHeroesVisible = () => {
          if (heroLines.length) {
            gsap.set(heroLines, { clearProps: "transform,opacity,visibility" });
          }
          if (heroFades.length) {
            gsap.set(heroFades, { clearProps: "transform,opacity,visibility" });
          }
          if (heroPlates.length) {
            gsap.set(heroPlates, { clearProps: "clipPath" });
          }
          if (heroRules.length) {
            gsap.set(heroRules, { clearProps: "transform,transformOrigin" });
          }
        };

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
        };

        const primeHeroes = () => {
          if (heroRules.length) gsap.set(heroRules, ruleSpec.fromVars);
          if (heroLines.length) gsap.set(heroLines, lineSpec.fromVars);
          if (heroFades.length) gsap.set(heroFades, fadeSpec.fromVars);
          if (heroPlates.length) gsap.set(heroPlates, plateSpec.fromVars);
        };

        const playImmediate = () => {
          if (heroPlayed) return;
          heroPlayed = true;
          heroTl?.kill();
          primeHeroes();

          heroTl = gsap.timeline({
            defaults: { overwrite: "auto" },
            onComplete: () => {
              heroTl = null;
              restoreHeroesVisible();
              bindHeroReplay();
            },
          });

          if (heroRules.length) {
            heroTl.to(
              heroRules,
              {
                ...ruleSpec.toVars,
                stagger: 0.08,
              },
              0,
            );
          }
          if (heroLines.length) {
            heroTl.to(
              heroLines,
              {
                ...lineSpec.toVars,
                stagger: DURATION.stagger,
              },
              0.04,
            );
          }
          if (heroFades.length) {
            heroTl.to(
              heroFades,
              {
                ...fadeSpec.toVars,
                stagger: 0.055,
              },
              0.16,
            );
          }
          if (heroPlates.length) {
            heroTl.to(
              heroPlates,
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
          const transitionPhase =
            document.documentElement.dataset.routeTransition;

          if (transitionPhase === "covering") {
            // Safe to prime: transition veil is covering the viewport and WILL emit page-reveal
            primeHeroes();
            onReady = () => playImmediate();
            window.addEventListener("signal:page-reveal", onReady, {
              once: true,
            });
            window.addEventListener("signal:route-transition-done", onReady, {
              once: true,
            });
          } else if (isPreloaderDone || transitionPhase === "revealing") {
            // Play immediately on fresh load after preloader, route revisit, or mid-reveal mount
            playImmediate();
          } else {
            primeHeroes();
            onReady = () => playImmediate();
            window.addEventListener("signal:entry-complete", onReady, {
              once: true,
            });
          }
        } else {
          bindHeroReplay();
        }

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

        return () => {
          heroTl?.kill();
          cleanups.forEach((fn) => fn());
          if (onReady) {
            window.removeEventListener("signal:entry-complete", onReady);
            window.removeEventListener("signal:page-reveal", onReady);
            window.removeEventListener("signal:route-transition-done", onReady);
          }
          // Guarantee hero content never stays stuck hidden if scope unmounts mid-animation
          restoreHeroesVisible();
        };
      });

      return () => media.revert();
    },
    { scope: scopeRef, dependencies: [pathname] },
  );

  return (
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}
