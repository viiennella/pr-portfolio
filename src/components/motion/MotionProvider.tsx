"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type MotionControls = {
  pauseScroll: () => void;
  resumeScroll: () => void;
  refreshScroll: () => void;
  scrollToTarget: (target: HTMLElement | string | number, offset?: number) => void;
};

const MotionContext = createContext<MotionControls | null>(null);

export function useMotion() {
  const value = useContext(MotionContext);
  if (!value) throw new Error("useMotion must be used inside MotionProvider");
  return value;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const pausedRef = useRef(false);
  const refreshRafRef = useRef<number | null>(null);
  const pendingRefreshRef = useRef(false);

  const pauseScroll = useCallback(() => {
    pausedRef.current = true;
    lenisRef.current?.stop();
    document.documentElement.dataset.scrollLocked = "true";
  }, []);

  const resumeScroll = useCallback(() => {
    pausedRef.current = false;
    delete document.documentElement.dataset.scrollLocked;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lenisRef.current?.start();
    }
  }, []);

  const refreshScroll = useCallback(() => {
    if (document.documentElement.dataset.routeTransition) {
      pendingRefreshRef.current = true;
      return;
    }
    if (refreshRafRef.current !== null) return;
    refreshRafRef.current = requestAnimationFrame(() => {
      refreshRafRef.current = null;
      if (document.documentElement.dataset.routeTransition) {
        pendingRefreshRef.current = true;
        return;
      }
      pendingRefreshRef.current = false;
      ScrollTrigger.refresh();
    });
  }, []);

  const scrollToTarget = useCallback(
    (target: HTMLElement | string | number, offset = 0) => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const lenis = lenisRef.current;

      if (lenis && !reduced) {
        lenis.scrollTo(target, {
          offset,
          duration: 1.15,
          easing: (t) => 1 - Math.pow(1 - t, 4),
          immediate: false,
        });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({
          top: Math.max(0, target + offset),
          behavior: reduced ? "auto" : "smooth",
        });
        return;
      }

      const el =
        typeof target === "string"
          ? document.querySelector<HTMLElement>(target)
          : target;
      if (!el) return;

      const top =
        el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: reduced ? "auto" : "smooth",
      });
    },
    [],
  );

  useEffect(() => {
    let disposed = false;
    const mediaQuery = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
    );
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const destroyLenis = () => {
      const current = lenisRef.current;
      if (!current) return;
      gsap.ticker.remove(tick);
      current.off("scroll", onLenisScroll);
      current.destroy();
      lenisRef.current = null;
    };

    const onLenisScroll = () => ScrollTrigger.update();
    const tick = (time: number) => lenisRef.current?.raf(time * 1000);

    const createLenis = () => {
      if (
        disposed ||
        lenisRef.current ||
        reducedQuery.matches ||
        !mediaQuery.matches
      )
        return;
      const lenis = new Lenis({
        autoRaf: false,
        smoothWheel: true,
        lerp: 0.085,
        wheelMultiplier: 0.9,
        syncTouch: false,
        touchMultiplier: 1,
        infinite: false,
      });
      lenisRef.current = lenis;
      lenis.on("scroll", onLenisScroll);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      if (
        pausedRef.current ||
        document.documentElement.dataset.scrollLocked === "true"
      ) {
        lenis.stop();
      }
    };

    const syncMode = () => {
      if (mediaQuery.matches && !reducedQuery.matches) {
        createLenis();
      } else {
        destroyLenis();
      }
    };

    const onScrollLock = (event: Event) => {
      const custom = event as CustomEvent<{ locked: boolean }>;
      if (custom.detail?.locked) {
        pausedRef.current = true;
        lenisRef.current?.stop();
      } else {
        pausedRef.current = false;
        if (!reducedQuery.matches) {
          lenisRef.current?.start();
        }
      }
    };

    const onImageLoad = (event: Event) => {
      if (event.target instanceof HTMLImageElement) refreshScroll();
    };
    const onLayoutRefresh = () => refreshScroll();
    const onTransitionDone = () => {
      if (pendingRefreshRef.current) {
        refreshScroll();
      }
    };

    mediaQuery.addEventListener("change", syncMode);
    reducedQuery.addEventListener("change", syncMode);
    window.addEventListener(
      "signal:scroll-lock",
      onScrollLock as EventListener,
    );
    window.addEventListener("signal:layout-refresh", onLayoutRefresh);
    window.addEventListener("signal:route-transition-done", onTransitionDone);
    document.addEventListener("load", onImageLoad, true);
    window.addEventListener("load", refreshScroll, { once: true });
    void document.fonts?.ready.then(refreshScroll);
    syncMode();

    return () => {
      disposed = true;
      if (refreshRafRef.current !== null) {
        cancelAnimationFrame(refreshRafRef.current);
        refreshRafRef.current = null;
      }
      mediaQuery.removeEventListener("change", syncMode);
      reducedQuery.removeEventListener("change", syncMode);
      window.removeEventListener(
        "signal:scroll-lock",
        onScrollLock as EventListener,
      );
      window.removeEventListener("signal:layout-refresh", onLayoutRefresh);
      window.removeEventListener(
        "signal:route-transition-done",
        onTransitionDone,
      );
      document.removeEventListener("load", onImageLoad, true);
      window.removeEventListener("load", refreshScroll);
      destroyLenis();
    };
  }, [refreshScroll]);

  useEffect(() => {
    refreshScroll();
  }, [pathname, refreshScroll]);

  const controls = useMemo(
    () => ({ pauseScroll, resumeScroll, refreshScroll, scrollToTarget }),
    [pauseScroll, resumeScroll, refreshScroll, scrollToTarget],
  );

  return (
    <MotionContext.Provider value={controls}>{children}</MotionContext.Provider>
  );
}
