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
import { DURATION, getTransitionChapter, GSAP_EASE } from "@/lib/motion";

type TransitionApi = {
  navigate: (href: string, replace?: boolean) => void;
  isTransitioning: boolean;
};

const TransitionContext = createContext<TransitionApi | null>(null);

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
  revealed: boolean;
};

/**
 * Editorial Aperture Turn — Slow, Cinematic Couture Page Transition (~1.44s)
 *
 * Strictly isolated overlay layer:
 * - Animates ONLY `.aperture-transition` fixed overlay elements (ivory veil,
 *   deep ink veil, masked destination numeral & italic title).
 * - NEVER mutates `#main-content` transform, scale, transformOrigin, opacity,
 *   or positioning, so ScrollTriggers, sticky rails, and editorial typography
 *   keep exact true layout coordinates across every navigation.
 *
 * Uses a deterministic three-state dataset phase on <html>:
 *   "covering"  -> veil is closing / route is committing (incoming heroes may prime safely)
 *   "revealing" -> veil is opening and signal:page-reveal has dispatched (heroes must reveal immediately)
 *   (unset)     -> idle
 */
export function RouteTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const stageRef = useRef<HTMLDivElement>(null);
  const ivoryVeilRef = useRef<HTMLDivElement>(null);
  const inkVeilRef = useRef<HTMLDivElement>(null);
  const numeralRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const busyRef = useRef(false);
  const tokenRef = useRef(0);
  const pendingRef = useRef<Pending | null>(null);
  const coverPromiseRef = useRef<Promise<void>>(Promise.resolve());
  const previousPathRef = useRef(pathname);
  const failsafeRef = useRef<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [chapter, setChapter] = useState(() => getTransitionChapter(pathname));

  const clearFailsafe = useCallback(() => {
    if (failsafeRef.current !== null) {
      window.clearTimeout(failsafeRef.current);
      failsafeRef.current = null;
    }
  }, []);

  const cover = useCallback(
    (
      nextPath: string,
      direction: Direction,
      duration: number = DURATION.transitionCover,
    ) => {
      setChapter(getTransitionChapter(nextPath));
      setVisible(true);
      setIsTransitioning(true);

      const stage = stageRef.current;
      const ivory = ivoryVeilRef.current;
      const ink = inkVeilRef.current;
      const numeral = numeralRef.current;
      const title = titleRef.current;
      if (!stage || !ivory || !ink) return Promise.resolve();

      const enterClip =
        direction === 1
          ? "inset(100% 0% 0% 0%)"
          : "inset(0% 0% 100% 0%)";

      gsap.killTweensOf([ivory, ink, numeral, title].filter(Boolean));
      gsap.set(ivory, { clipPath: enterClip });
      gsap.set(ink, { clipPath: enterClip });
      if (numeral) gsap.set(numeral, { yPercent: 120, autoAlpha: 0 });
      if (title) gsap.set(title, { yPercent: 125, autoAlpha: 0 });

      return new Promise<void>((resolve) => {
        const tl = gsap.timeline({ onComplete: resolve });

        tl.to(
          ivory,
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: duration * 0.88,
            ease: GSAP_EASE.folioIn,
          },
          0,
        );

        tl.to(
          ink,
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: duration * 0.92,
            ease: GSAP_EASE.folioIn,
          },
          0.07,
        );

        if (numeral) {
          tl.to(
            numeral,
            {
              yPercent: 0,
              autoAlpha: 1,
              duration: 0.42,
              ease: GSAP_EASE.editorial,
            },
            duration * 0.56,
          );
        }
        if (title) {
          tl.to(
            title,
            {
              yPercent: 0,
              autoAlpha: 1,
              duration: 0.52,
              ease: GSAP_EASE.editorial,
            },
            duration * 0.62,
          );
        }
        tl.to({}, { duration: 0.14 });
      });
    },
    [],
  );

  const reveal = useCallback(
    (moveFocus: boolean, direction: Direction = 1, token?: number) => {
      const pending = pendingRef.current;
      if (token !== undefined && pending?.token !== token) return;
      if (pending) {
        if (pending.revealed) return;
        pending.revealed = true;
      }

      clearFailsafe();

      const ivory = ivoryVeilRef.current;
      const ink = inkVeilRef.current;
      const numeral = numeralRef.current;
      const title = titleRef.current;

      const emitPageReveal = () => {
        document.documentElement.dataset.routeTransition = "revealing";
        window.dispatchEvent(new Event("signal:page-reveal"));
      };

      const finish = () => {
        if (ivory) gsap.set(ivory, { clipPath: "inset(100% 0% 0% 0%)" });
        if (ink) gsap.set(ink, { clipPath: "inset(100% 0% 0% 0%)" });
        if (numeral) gsap.set(numeral, { yPercent: 120, autoAlpha: 0 });
        if (title) gsap.set(title, { yPercent: 125, autoAlpha: 0 });
        setVisible(false);
        setIsTransitioning(false);
        busyRef.current = false;
        pendingRef.current = null;
        delete document.documentElement.dataset.scrollLocked;
        delete document.documentElement.dataset.routeTransition;
        window.dispatchEvent(
          new CustomEvent("signal:scroll-lock", { detail: { locked: false } }),
        );
        // Single coordinated handoff: MotionProvider handles the sole debounced ScrollTrigger.refresh()
        window.dispatchEvent(new Event("signal:route-transition-done"));
        if (moveFocus) {
          const main = document.querySelector<HTMLElement>("#main-content");
          const heading = main?.querySelector<HTMLElement>("h1");
          const target = heading ?? main;
          target?.setAttribute("tabindex", "-1");
          target?.focus({ preventScroll: true });
        }
      };

      if (!ivory || !ink || prefersReducedMotion()) {
        emitPageReveal();
        finish();
        return;
      }

      const exitClip =
        direction === 1
          ? "inset(0% 0% 100% 0%)"
          : "inset(100% 0% 0% 0%)";
      const dur = DURATION.transitionReveal;

      gsap.killTweensOf([ivory, ink, numeral, title].filter(Boolean));

      const tl = gsap.timeline({ onComplete: finish });

      if (numeral) {
        tl.to(
          numeral,
          {
            yPercent: -120,
            autoAlpha: 0,
            duration: 0.28,
            ease: "power3.in",
          },
          0,
        );
      }
      if (title) {
        tl.to(
          title,
          {
            yPercent: -125,
            autoAlpha: 0,
            duration: 0.32,
            ease: "power3.in",
          },
          0.03,
        );
      }

      tl.to(
        ink,
        {
          clipPath: exitClip,
          duration: dur * 0.92,
          ease: GSAP_EASE.editorialInOut,
        },
        0.14,
      );

      tl.to(
        ivory,
        {
          clipPath: exitClip,
          duration: dur * 0.94,
          ease: GSAP_EASE.editorialInOut,
        },
        0.22,
      );

      tl.call(emitPageReveal, [], 0.34);
    },
    [clearFailsafe],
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
      clearFailsafe();
      busyRef.current = true;
      tokenRef.current += 1;
      const token = tokenRef.current;
      pendingRef.current = {
        path: nextPath,
        source: "link",
        direction: 1,
        token,
        revealed: false,
      };
      if (prefersReducedMotion()) {
        window.dispatchEvent(new Event("signal:menu-close"));
        coverPromiseRef.current = Promise.resolve();
        if (replace) router.replace(href);
        else router.push(href);
        failsafeRef.current = window.setTimeout(() => {
          if (pendingRef.current?.token === token) {
            busyRef.current = false;
            pendingRef.current = null;
          }
        }, 3800);
        return;
      }
      document.documentElement.dataset.routeTransition = "covering";
      window.dispatchEvent(new Event("signal:menu-handoff"));
      document.documentElement.dataset.scrollLocked = "true";
      window.dispatchEvent(
        new CustomEvent("signal:scroll-lock", { detail: { locked: true } }),
      );
      coverPromiseRef.current = cover(nextPath, 1, DURATION.transitionCover);
      void coverPromiseRef.current.then(() => {
        if (pendingRef.current?.token !== token) return;
        if (replace) router.replace(href);
        else router.push(href);
      });
      failsafeRef.current = window.setTimeout(() => {
        if (
          pendingRef.current?.token === token &&
          window.location.pathname === previousPathRef.current
        ) {
          reveal(false, 1, token);
        }
      }, 3800);
    },
    [clearFailsafe, cover, pathname, reveal, router],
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
        reveal(pending.source === "link", pending.direction, pending.token),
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
      clearFailsafe();
      tokenRef.current += 1;
      const token = tokenRef.current;
      busyRef.current = true;
      pendingRef.current = {
        path: nextPath,
        source: "history",
        direction: -1,
        token,
        revealed: false,
      };
      if (prefersReducedMotion()) {
        coverPromiseRef.current = Promise.resolve();
        failsafeRef.current = window.setTimeout(() => {
          if (pendingRef.current?.token === token) {
            busyRef.current = false;
            pendingRef.current = null;
          }
        }, 3800);
        return;
      }
      document.documentElement.dataset.routeTransition = "covering";
      window.dispatchEvent(new Event("signal:menu-handoff"));
      document.documentElement.dataset.scrollLocked = "true";
      window.dispatchEvent(
        new CustomEvent("signal:scroll-lock", { detail: { locked: true } }),
      );
      coverPromiseRef.current = cover(
        nextPath,
        -1,
        DURATION.transitionCover * 0.9,
      );
      void coverPromiseRef.current.then(() => {
        if (pendingRef.current?.token !== token) return;
        if (window.location.pathname === previousPathRef.current) {
          reveal(false, -1, token);
        }
      });
      failsafeRef.current = window.setTimeout(() => {
        if (
          pendingRef.current?.token === token &&
          !pendingRef.current.revealed
        ) {
          reveal(false, -1, token);
        }
      }, 3800);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [clearFailsafe, cover, reveal]);

  useEffect(() => {
    return () => {
      clearFailsafe();
      delete document.documentElement.dataset.routeTransition;
    };
  }, [clearFailsafe]);

  const api = useMemo(
    () => ({ navigate, isTransitioning }),
    [navigate, isTransitioning],
  );

  return (
    <TransitionContext.Provider value={api}>
      {children}
      <div
        ref={stageRef}
        className={`aperture-transition${visible ? " is-visible" : ""}`}
        aria-hidden="true"
      >
        <div
          ref={ivoryVeilRef}
          className="aperture-transition__layer aperture-transition__layer--ivory"
        />
        <div
          ref={inkVeilRef}
          className="aperture-transition__layer aperture-transition__layer--ink"
        >
          <div className="aperture-transition__caption">
            <span className="aperture-transition__mask">
              <span ref={numeralRef} className="aperture-transition__numeral">
                {chapter.numeral}
              </span>
            </span>
            <span className="aperture-transition__mask aperture-transition__mask--title">
              <span ref={titleRef} className="aperture-transition__title">
                {chapter.label}
              </span>
            </span>
          </div>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
