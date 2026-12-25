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
  /** When true, hero opening waits cleanly for preloader entry-complete or route transition page-reveal */
  immediate?: boolean;
};

/**
 * Unified editorial reveal scope used across every route.
 * - Immediately primes [data-reveal-hero] elements into their hidden start state before
 *   the preloader or page transition opens so there is zero flash-then-snap glitch.
 * - Plates animate clip-path ONLY (never scale) so CSS image hover zooms never fight GSAP.
 * - Every element — including homepage hero and inner page headings — replays cleanly
 *   via dual-boundary off-screen hysteresis in both scroll directions.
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
          // Generous yPercent clears expanded glyph-safe descender padding on italic Bodoni Moda
          fromVars: { yPercent: 128, autoAlpha: 0 },
          toVars: {
            yPercent: 0,
            autoAlpha: 1,
            duration: DURATION.reveal,
            ease: GSAP_EASE.editorial,
          },
        };

        const plateSpec = {
          // Clip-path ONLY on outer plate so child <img> hover transforms never compete with GSAP
          fromVars: { clipPath: "inset(12% 0% 0% 0%)" },
          toVars: {
            clipPath: "inset(0% 0% 0% 0%)",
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
        };

        const primeHeroes = () => {
          if (heroRules.length) gsap.set(heroRules, ruleSpec.fromVars);
          if (heroLines.length) gsap.set(heroLines, lineSpec.fromVars);
          if (heroFades.length) gsap.set(heroFades, fadeSpec.fromVars);
          if (heroPlates.length) gsap.set(heroPlates, plateSpec.fromVars);
        };

        const playImmediate = () => {
          const tl = gsap.timeline({
            defaults: { overwrite: "auto" },
            onComplete: () => {
              // Ensure clean resting inline styles and hand off ownership to replay triggers
              if (heroLines.length) {
                gsap.set(heroLines, { yPercent: 0, autoAlpha: 1 });
              }
              if (heroFades.length) {
                gsap.set(heroFades, { y: 0, autoAlpha: 1 });
              }
              if (heroPlates.length) {
                gsap.set(heroPlates, { clipPath: "inset(0% 0% 0% 0%)" });
              }
              if (heroRules.length) {
                gsap.set(heroRules, { scaleX: 1 });
              }
              bindHeroReplay();
            },
          });

          if (heroRules.length) {
            tl.to(
              heroRules,
              {
                ...ruleSpec.toVars,
                stagger: 0.08,
              },
              0,
            );
          }
          if (heroLines.length) {
            tl.to(
              heroLines,
              {
                ...lineSpec.toVars,
                stagger: DURATION.stagger,
              },
              0.04,
            );
          }
          if (heroFades.length) {
            tl.to(
              heroFades,
              {
                ...fadeSpec.toVars,
                stagger: 0.055,
              },
              0.16,
            );
          }
          if (heroPlates.length) {
            tl.to(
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
          const isTransitioning =
            document.documentElement.dataset.routeTransition === "true";

          // ALWAYS prime heroes into their clean initial hidden state immediately so they
          // never flash fully visible behind the preloader or parting transition veil.
          primeHeroes();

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
