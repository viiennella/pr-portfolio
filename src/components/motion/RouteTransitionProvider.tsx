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
 * Editorial Aperture Turn — Slow, Cinematic Couture Page Transition (~1.44s)
 *
 * Phase 1 (0.00s -> 0.62s):
 *   Outgoing page gently recedes in depth while a deep ink silk veil rises
 *   smoothly via clip-path. The destination numeral and Bodoni italic title
 *   glide cleanly into the quiet dark frame.
 *
 * Phase 2 (after route commit, ~0.68s):
 *   The title lifts softly out as the ink veil parts upward ahead of a thin
 *   warm ivory paper edge, revealing the incoming page settling smoothly into
 *   place as hero typography rises seamlessly underneath.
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
  const [visible, setVisible] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [chapter, setChapter] = useState(() => getTransitionChapter(pathname));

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
      const shell = document.querySelector<HTMLElement>("#main-content");
      if (!stage || !ivory || !ink) return Promise.resolve();

      const mobile = isMobileViewport();
      const enterClip =
        direction === 1
          ? "inset(100% 0% 0% 0%)"
          : "inset(0% 0% 100% 0%)";
      const exitY = direction === 1 ? (mobile ? -18 : -28) : mobile ? 18 : 28;
      const recessScale = mobile ? 0.985 : 0.968;

      gsap.killTweensOf([ivory, ink, numeral, title, shell].filter(Boolean));
      gsap.set(ivory, { clipPath: enterClip });
      gsap.set(ink, { clipPath: enterClip });
      if (numeral) gsap.set(numeral, { yPercent: 120, autoAlpha: 0 });
      if (title) gsap.set(title, { yPercent: 125, autoAlpha: 0 });
      if (shell) {
        gsap.set(shell, {
          transformOrigin: direction === 1 ? "center top" : "center bottom",
        });
      }

      return new Promise<void>((resolve) => {
        const tl = gsap.timeline({ onComplete: resolve });

        if (shell) {
          tl.to(
            shell,
            {
              y: exitY,
              scale: recessScale,
              duration,
              ease: GSAP_EASE.folioIn,
              force3D: true,
            },
            0,
          );
        }

        // Warm ivory leading edge rises briefly ahead of matte ink curtain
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

        // Poised destination mark settles gently into the dark aperture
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
        // Subtle stillness beat so the destination registers with calm authority
        tl.to({}, { duration: 0.14 });
      });
    },
    [],
  );

  const reveal = useCallback(
    (moveFocus: boolean, direction: Direction = 1) => {
      const ivory = ivoryVeilRef.current;
      const ink = inkVeilRef.current;
      const numeral = numeralRef.current;
      const title = titleRef.current;
      const shell = document.querySelector<HTMLElement>("#main-content");

      const emitPageReveal = () => {
        window.dispatchEvent(new Event("signal:page-reveal"));
      };

      const finish = () => {
        if (ivory) gsap.set(ivory, { clipPath: "inset(100% 0% 0% 0%)" });
        if (ink) gsap.set(ink, { clipPath: "inset(100% 0% 0% 0%)" });
        if (numeral) gsap.set(numeral, { yPercent: 120, autoAlpha: 0 });
        if (title) gsap.set(title, { yPercent: 125, autoAlpha: 0 });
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

      if (!ivory || !ink || prefersReducedMotion()) {
        emitPageReveal();
        finish();
        return;
      }

      const mobile = isMobileViewport();
      const exitClip =
        direction === 1
          ? "inset(0% 0% 100% 0%)"
          : "inset(100% 0% 0% 0%)";
      const settleY = direction === 1 ? (mobile ? 18 : 26) : mobile ? -18 : -26;
      const settleScale = mobile ? 1.014 : 1.022;
      const dur = DURATION.transitionReveal;

      gsap.killTweensOf([ivory, ink, numeral, title, shell].filter(Boolean));
      if (shell) {
        gsap.set(shell, {
          y: settleY,
          scale: settleScale,
          transformOrigin: direction === 1 ? "center top" : "center bottom",
          force3D: true,
        });
      }

      const tl = gsap.timeline({ onComplete: finish });

      // Lift chapter typography cleanly before parting the veil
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

      // Ink curtain parts upward first, trailing a quiet warm ivory edge behind it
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

      if (shell) {
        tl.to(
          shell,
          {
            y: 0,
            scale: 1,
            duration: dur,
            ease: GSAP_EASE.editorial,
            force3D: true,
          },
          0.18,
        );
      }

      // Hero typography begins rising smoothly right as the aperture unveils it
      tl.call(emitPageReveal, [], 0.34);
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
      coverPromiseRef.current = cover(nextPath, 1, DURATION.transitionCover);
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
      coverPromiseRef.current = cover(
        nextPath,
        -1,
        DURATION.transitionCover * 0.9,
      );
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
