"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { DURATION, GSAP_EASE } from "@/lib/motion";

type TransitionApi = {
  navigate: (href: string, replace?: boolean) => void;
  isTransitioning: boolean;
};

const TransitionContext = createContext<TransitionApi | null>(null);

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isMobileViewport() {
  return window.matchMedia("(max-width: 767px)").matches;
}

export function useRouteTransition() {
  const value = useContext(TransitionContext);
  if (!value)
    throw new Error(
      "useRouteTransition must be used inside RouteTransitionProvider",
    );
  return value;
}

type Direction = 1 | -1;

type Pending = {
  path: string;
  source: "link" | "history";
  direction: Direction;
  token: number;
};

/**
 * Folio Turn — Asymmetric Dual-Plane Editorial Broadsheet Transition
 * Pure deep ink (#171717) under-sheet + warm ivory (#F4F0E9) folio sheet sweep
 * continuously along one horizontal vector (~0.95s total), with outgoing page
 * recession and incoming counter-settle. Zero captions, zero seam bars, zero clutter.
 */
export function RouteTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const stageRef = useRef<HTMLDivElement>(null);
  const inkSheetRef = useRef<HTMLDivElement>(null);
  const ivorySheetRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);
  const tokenRef = useRef(0);
  const pendingRef = useRef<Pending | null>(null);
  const coverPromiseRef = useRef<Promise<void>>(Promise.resolve());
  const previousPathRef = useRef(pathname);
  const [visible, setVisible] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const cover = useCallback(
    (direction: Direction, duration: number = DURATION.folioCover) => {
      setVisible(true);
      setIsTransitioning(true);
      const stage = stageRef.current;
      const ink = inkSheetRef.current;
      const ivory = ivorySheetRef.current;
      const shell = document.querySelector<HTMLElement>("#main-content");
      if (!stage || !ink || !ivory) return Promise.resolve();

      const mobile = isMobileViewport();
      const enterFrom = direction === 1 ? 102 : -102;
      const exitDrift = direction === 1 ? (mobile ? -2.5 : -4) : mobile ? 2.5 : 4;
      const recessScale = mobile ? 0.985 : 0.965;
      const origin = direction === 1 ? "left center" : "right center";

      gsap.killTweensOf([ink, ivory, shell].filter(Boolean));
      gsap.set(ink, { xPercent: enterFrom, force3D: true });
      gsap.set(ivory, { xPercent: enterFrom, force3D: true });
      if (shell) {
        gsap.set(shell, { transformOrigin: origin });
      }

      return new Promise<void>((resolve) => {
        const tl = gsap.timeline({ onComplete: resolve });

        if (shell) {
          tl.to(
            shell,
            {
              xPercent: exitDrift,
              scale: recessScale,
              duration,
              ease: GSAP_EASE.folioIn,
              force3D: true,
            },
            0,
          );
        }

        // Deep ink sheet leads slightly to catch editorial weight and shadow
        tl.to(
          ink,
          {
            xPercent: 0,
            duration: duration * 0.88,
            ease: GSAP_EASE.folioIn,
            force3D: true,
          },
          0,
        );

        // Warm ivory broadsheet glides right behind the ink leading edge
        tl.to(
          ivory,
          {
            xPercent: 0,
            duration: duration * 0.9,
            ease: GSAP_EASE.folioIn,
            force3D: true,
          },
          0.065,
        );
      });
    },
    [],
  );

  const reveal = useCallback(
    (moveFocus: boolean, direction: Direction = 1) => {
      const ink = inkSheetRef.current;
      const ivory = ivorySheetRef.current;
      const shell = document.querySelector<HTMLElement>("#main-content");

      const emitPageReveal = () => {
        window.dispatchEvent(new Event("signal:page-reveal"));
      };

      const finish = () => {
        if (ink) gsap.set(ink, { xPercent: 102 });
        if (ivory) gsap.set(ivory, { xPercent: 102 });
        if (shell) gsap.set(shell, { clearProps: "transform,transformOrigin" });
        setVisible(false);
        setIsTransitioning(false);
        busyRef.current = false;
        pendingRef.current = null;
        delete document.documentElement.dataset.scrollLocked;
        delete document.documentElement.dataset.routeTransition;
        window.dispatchEvent(
          new CustomEvent("signal:scroll-lock", { detail: { locked: false } }),
        );
        window.dispatchEvent(new Event("signal:layout-refresh"));
        if (moveFocus) {
          const main = document.querySelector<HTMLElement>("#main-content");
          const heading = main?.querySelector<HTMLElement>("h1");
          const target = heading ?? main;
          target?.setAttribute("tabindex", "-1");
          target?.focus({ preventScroll: true });
        }
      };

      if (!ink || !ivory || prefersReducedMotion()) {
        emitPageReveal();
        finish();
        return;
      }

      const mobile = isMobileViewport();
      const exitTo = direction === 1 ? -102 : 102;
      const settleFrom =
        direction === 1 ? (mobile ? 2.5 : 3.5) : mobile ? -2.5 : -3.5;
      const settleScale = mobile ? 1.015 : 1.025;
      const origin = direction === 1 ? "right center" : "left center";
      const dur = DURATION.folioReveal;

      gsap.killTweensOf([ink, ivory, shell].filter(Boolean));
      if (shell) {
        gsap.set(shell, {
          xPercent: settleFrom,
          scale: settleScale,
          transformOrigin: origin,
          force3D: true,
        });
      }

      const tl = gsap.timeline({ onComplete: finish });

      // Continue sweeping forward along the exact same horizontal vector (never backtrack)
      tl.to(
        ivory,
        {
          xPercent: exitTo,
          duration: dur * 0.9,
          ease: GSAP_EASE.folioOut,
          force3D: true,
        },
        0.02,
      );

      // Deep ink edge trails smoothly behind the ivory folio as the new page emerges
      tl.to(
        ink,
        {
          xPercent: exitTo,
          duration: dur * 0.92,
          ease: GSAP_EASE.folioOut,
          force3D: true,
        },
        0.085,
      );

      if (shell) {
        tl.to(
          shell,
          {
            xPercent: 0,
            scale: 1,
            duration: dur,
            ease: GSAP_EASE.folioOut,
            force3D: true,
          },
          0.02,
        );
      }

      // Release hero typography reveal right as the broadsheet edge unveils the heading
      tl.call(emitPageReveal, [], 0.16);
    },
    [],
  );

  const navigate = useCallback(
    (href: string, replace = false) => {
      const url = new URL(href, window.location.href);
      const nextPath = url.pathname;
      if (url.origin !== window.location.origin) {
        window.location.assign(url.href);
        return;
      }
      if (nextPath === pathname) {
        window.dispatchEvent(new Event("signal:menu-close"));
        if (url.hash) {
          document
            .querySelector(url.hash)
            ?.scrollIntoView({ behavior: "smooth" });
          return;
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (busyRef.current) return;
      busyRef.current = true;
      tokenRef.current += 1;
      const token = tokenRef.current;
      pendingRef.current = {
        path: nextPath,
        source: "link",
        direction: 1,
        token,
      };
      if (prefersReducedMotion()) {
        window.dispatchEvent(new Event("signal:menu-close"));
        coverPromiseRef.current = Promise.resolve();
        if (replace) router.replace(href);
        else router.push(href);
        window.setTimeout(() => {
          if (
            pendingRef.current?.token === token &&
            window.location.pathname === previousPathRef.current
          ) {
            busyRef.current = false;
            pendingRef.current = null;
          }
        }, 3800);
        return;
      }
      document.documentElement.dataset.routeTransition = "true";
      window.dispatchEvent(new Event("signal:menu-handoff"));
      document.documentElement.dataset.scrollLocked = "true";
      window.dispatchEvent(
        new CustomEvent("signal:scroll-lock", { detail: { locked: true } }),
      );
      coverPromiseRef.current = cover(1, DURATION.folioCover);
      void coverPromiseRef.current.then(() => {
        if (pendingRef.current?.token !== token) return;
        if (replace) router.replace(href);
        else router.push(href);
      });
      window.setTimeout(() => {
        if (
          pendingRef.current?.token === token &&
          window.location.pathname === previousPathRef.current
        ) {
          reveal(false, 1);
        }
      }, 3800);
    },
    [cover, pathname, reveal, router],
  );

  useEffect(() => {
    if (pathname === previousPathRef.current) return;
    previousPathRef.current = pathname;
    const pending = pendingRef.current;
    if (!pending || pathname !== pending.path) return;
    let cancelled = false;
    void coverPromiseRef.current.then(() => {
      if (cancelled || pendingRef.current?.token !== pending.token) return;
      requestAnimationFrame(() =>
        reveal(pending.source === "link", pending.direction),
      );
    });
    return () => {
      cancelled = true;
    };
  }, [pathname, reveal]);

  useEffect(() => {
    const onPopState = () => {
      const nextPath = window.location.pathname;
      if (nextPath === previousPathRef.current) return;
      tokenRef.current += 1;
      const token = tokenRef.current;
      busyRef.current = true;
      pendingRef.current = {
        path: nextPath,
        source: "history",
        direction: -1,
        token,
      };
      if (prefersReducedMotion()) {
        coverPromiseRef.current = Promise.resolve();
        return;
      }
      document.documentElement.dataset.routeTransition = "true";
      window.dispatchEvent(new Event("signal:menu-handoff"));
      document.documentElement.dataset.scrollLocked = "true";
      window.dispatchEvent(
        new CustomEvent("signal:scroll-lock", { detail: { locked: true } }),
      );
      coverPromiseRef.current = cover(-1, DURATION.folioCover * 0.85);
      void coverPromiseRef.current.then(() => {
        if (pendingRef.current?.token !== token) return;
        if (window.location.pathname === previousPathRef.current)
          reveal(false, -1);
      });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [cover, reveal]);

  const api = useMemo(
    () => ({ navigate, isTransitioning }),
    [navigate, isTransitioning],
  );

  return (
    <TransitionContext.Provider value={api}>
      {children}
      <div
        ref={stageRef}
        className={`folio-turn${visible ? " is-visible" : ""}`}
        aria-hidden="true"
      >
        <div
          ref={inkSheetRef}
          className="folio-turn__sheet folio-turn__sheet--ink"
        />
        <div
          ref={ivorySheetRef}
          className="folio-turn__sheet folio-turn__sheet--ivory"
        />
      </div>
    </TransitionContext.Provider>
  );
}
