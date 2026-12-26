"use client";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import gsap from "gsap";
import { useMotion } from "@/components/motion/MotionProvider";
import { DURATION, GSAP_EASE } from "@/lib/motion";

type Options<T extends string> = {
  items: readonly T[];
  initialKey: T;
  onBeforeSwap?: (nextKey: T) => void;
};

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Shared editorial tab transition engine (Option C: Cinematic image-and-typography).
 *
 * Strictly isolated from full-page route transitions, EditorialReveal, and ScrollTrigger:
 * - Owns ONLY elements marked inside `panelRef` with:
 *     [data-tab-section]  -> band wrapper / container
 *     [data-tab-image]    -> cinematic curtain clip-path + inner image settle
 *     [data-tab-type]     -> directional editorial typography rise
 *     [data-tab-card]     -> staggered editorial card / ledger row entrance
 * - Rapid consecutive clicks cancel the active timeline deterministically so the
 *   latest selected tab always wins with zero overlapping timelines or stuck opacity.
 * - Uses temporary `minHeight` locking during swap to prevent scroll jumps when
 *   incoming content height differs from outgoing content.
 * - Clears ONLY animation-owned inline styles upon completion and unmount.
 */
export function useEditorialTabTransition<T extends string>({
  items,
  initialKey,
  onBeforeSwap,
}: Options<T>) {
  const { refreshScroll } = useMotion();
  const [activeKey, setActiveKey] = useState<T>(initialKey);
  const [displayedKey, setDisplayedKey] = useState<T>(initialKey);
  const panelRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const directionRef = useRef<1 | -1>(1);
  const tokenRef = useRef(0);
  const shouldAnimateInRef = useRef(false);
  const onBeforeSwapRef = useRef(onBeforeSwap);

  useEffect(() => {
    onBeforeSwapRef.current = onBeforeSwap;
  });

  const clearOwnedStyles = useCallback((panel: HTMLElement | null) => {
    if (!panel) return;
    const sections = panel.querySelectorAll<HTMLElement>("[data-tab-section]");
    const images = panel.querySelectorAll<HTMLElement>("[data-tab-image]");
    const innerImgs = panel.querySelectorAll<HTMLImageElement>(
      "[data-tab-image] img",
    );
    const types = panel.querySelectorAll<HTMLElement>("[data-tab-type]");
    const cards = panel.querySelectorAll<HTMLElement>("[data-tab-card]");

    if (sections.length) {
      gsap.set(sections, { clearProps: "transform,opacity,visibility" });
    }
    if (images.length) {
      gsap.set(images, { clearProps: "clipPath,transform,opacity,visibility" });
    }
    if (innerImgs.length) {
      gsap.set(innerImgs, { clearProps: "transform" });
    }
    if (types.length) {
      gsap.set(types, { clearProps: "transform,opacity,visibility" });
    }
    if (cards.length) {
      gsap.set(cards, { clearProps: "transform,opacity,visibility" });
    }
    panel.style.minHeight = "";
  }, []);

  const selectTab = useCallback(
    (nextKey: T) => {
      if (nextKey === activeKey) return;

      const prevIndex = items.indexOf(activeKey);
      const nextIndex = items.indexOf(nextKey);
      const dir: 1 | -1 =
        prevIndex === -1 || nextIndex === -1 || nextIndex >= prevIndex ? 1 : -1;
      directionRef.current = dir;
      setActiveKey(nextKey);

      tokenRef.current += 1;
      const token = tokenRef.current;

      tlRef.current?.kill();
      tlRef.current = null;

      const panel = panelRef.current;
      if (!panel || prefersReducedMotion()) {
        shouldAnimateInRef.current = false;
        onBeforeSwapRef.current?.(nextKey);
        setDisplayedKey(nextKey);
        clearOwnedStyles(panel);
        refreshScroll();
        return;
      }

      // Preserve outer height across exit + swap so scroll position never jumps
      const currentHeight = panel.getBoundingClientRect().height;
      if (currentHeight > 0) {
        panel.style.minHeight = `${Math.ceil(currentHeight)}px`;
      }

      const images = panel.querySelectorAll<HTMLElement>("[data-tab-image]");
      const innerImgs = panel.querySelectorAll<HTMLImageElement>(
        "[data-tab-image] img",
      );
      const types = panel.querySelectorAll<HTMLElement>("[data-tab-type]");
      const cards = panel.querySelectorAll<HTMLElement>("[data-tab-card]");
      const sections = panel.querySelectorAll<HTMLElement>("[data-tab-section]");

      const hasTargets =
        images.length > 0 ||
        types.length > 0 ||
        cards.length > 0 ||
        sections.length > 0;

      if (!hasTargets) {
        shouldAnimateInRef.current = true;
        onBeforeSwapRef.current?.(nextKey);
        setDisplayedKey(nextKey);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          if (tokenRef.current !== token) return;
          tlRef.current = null;
          shouldAnimateInRef.current = true;
          onBeforeSwapRef.current?.(nextKey);
          setDisplayedKey(nextKey);
        },
      });
      tlRef.current = tl;

      if (images.length) {
        tl.to(
          images,
          {
            clipPath: "inset(0% 0% 8% 0%)",
            autoAlpha: 0,
            duration: DURATION.tabOut,
            ease: "power2.in",
          },
          0,
        );
      }
      if (innerImgs.length) {
        tl.to(
          innerImgs,
          {
            scale: 1.035,
            duration: DURATION.tabOut,
            ease: "power2.in",
          },
          0,
        );
      }
      if (types.length) {
        tl.to(
          types,
          {
            y: -12 * dir,
            autoAlpha: 0,
            duration: DURATION.tabOut * 0.9,
            ease: "power2.in",
            stagger: 0.018,
          },
          0,
        );
      }
      if (cards.length) {
        tl.to(
          cards,
          {
            y: -14 * dir,
            autoAlpha: 0,
            duration: DURATION.tabOut * 0.92,
            ease: "power2.in",
            stagger: 0.02,
          },
          0,
        );
      }
      if (!images.length && !types.length && !cards.length && sections.length) {
        tl.to(
          sections,
          {
            autoAlpha: 0,
            y: -10 * dir,
            duration: DURATION.tabOut,
            ease: "power2.in",
          },
          0,
        );
      }
    },
    [activeKey, clearOwnedStyles, items, refreshScroll],
  );

  // Pre-paint incoming choreography once `displayedKey` commits to DOM
  useLayoutEffect(() => {
    if (!shouldAnimateInRef.current) return;
    shouldAnimateInRef.current = false;

    const panel = panelRef.current;
    if (!panel || prefersReducedMotion()) {
      clearOwnedStyles(panel);
      return;
    }

    const token = tokenRef.current;
    const dir = directionRef.current;

    const images = panel.querySelectorAll<HTMLElement>("[data-tab-image]");
    const innerImgs = panel.querySelectorAll<HTMLImageElement>(
      "[data-tab-image] img",
    );
    const types = panel.querySelectorAll<HTMLElement>("[data-tab-type]");
    const cards = panel.querySelectorAll<HTMLElement>("[data-tab-card]");
    const sections = panel.querySelectorAll<HTMLElement>("[data-tab-section]");

    // Prime incoming elements cleanly before paint (zero flash)
    if (images.length) {
      gsap.set(images, { clipPath: "inset(10% 0% 0% 0%)", autoAlpha: 0 });
    }
    if (innerImgs.length) {
      gsap.set(innerImgs, { scale: 1.055 });
    }
    if (types.length) {
      gsap.set(types, { y: 18 * dir, autoAlpha: 0 });
    }
    if (cards.length) {
      gsap.set(cards, { y: 22 * dir, autoAlpha: 0 });
    }
    if (!images.length && !types.length && !cards.length && sections.length) {
      gsap.set(sections, { autoAlpha: 0, y: 14 * dir });
    }

    const tl = gsap.timeline({
      defaults: { overwrite: "auto" },
      onComplete: () => {
        if (tokenRef.current !== token) return;
        tlRef.current = null;
        clearOwnedStyles(panel);
        refreshScroll();
      },
    });
    tlRef.current = tl;

    if (images.length) {
      tl.to(
        images,
        {
          clipPath: "inset(0% 0% 0% 0%)",
          autoAlpha: 1,
          duration: DURATION.tabIn * 1.08,
          ease: GSAP_EASE.editorialInOut,
        },
        0,
      );
    }
    if (innerImgs.length) {
      tl.to(
        innerImgs,
        {
          scale: 1,
          duration: DURATION.tabIn * 1.2,
          ease: GSAP_EASE.editorial,
        },
        0.04,
      );
    }
    if (types.length) {
      tl.to(
        types,
        {
          y: 0,
          autoAlpha: 1,
          duration: DURATION.tabIn,
          ease: GSAP_EASE.editorial,
          stagger: DURATION.tabStagger * 0.78,
        },
        0.04,
      );
    }
    if (cards.length) {
      tl.to(
        cards,
        {
          y: 0,
          autoAlpha: 1,
          duration: DURATION.tabIn,
          ease: GSAP_EASE.editorial,
          stagger: DURATION.tabStagger,
        },
        0.06,
      );
    }
    if (!images.length && !types.length && !cards.length && sections.length) {
      tl.to(
        sections,
        {
          autoAlpha: 1,
          y: 0,
          duration: DURATION.tabIn,
          ease: GSAP_EASE.editorial,
        },
        0,
      );
    }
  }, [displayedKey, clearOwnedStyles, refreshScroll]);

  useEffect(() => {
    const panel = panelRef.current;
    return () => {
      tlRef.current?.kill();
      tlRef.current = null;
      clearOwnedStyles(panel);
    };
  }, [clearOwnedStyles]);

  return {
    activeKey,
    displayedKey,
    panelRef,
    selectTab,
  };
}
