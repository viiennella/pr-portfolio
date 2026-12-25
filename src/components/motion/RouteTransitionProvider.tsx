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
import { getRouteTitle } from "@/lib/route-titles";
import { site } from "@/lib/site";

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

type Pending = {
  path: string;
  title: string;
  source: "link" | "history";
  token: number;
};

export function RouteTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtainRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const busyRef = useRef(false);
  const tokenRef = useRef(0);
  const pendingRef = useRef<Pending | null>(null);
  const coverPromiseRef = useRef<Promise<void>>(Promise.resolve());
  const previousPathRef = useRef(pathname);
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState<string>(site.name);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const cover = useCallback(
    (nextTitle: string, duration: number = DURATION.curtainIn) => {
      setTitle(nextTitle);
      setVisible(true);
      setIsTransitioning(true);
      const curtain = curtainRef.current;
      const label = titleRef.current;
      if (!curtain) return Promise.resolve();
      gsap.killTweensOf([curtain, label].filter(Boolean));
      gsap.set(curtain, { yPercent: -100, autoAlpha: 1 });
      if (label) gsap.set(label, { yPercent: 60, autoAlpha: 0 });

      return new Promise<void>((resolve) => {
        const tl = gsap.timeline({ onComplete: resolve });
        tl.to(curtain, {
          yPercent: 0,
          duration,
          ease: GSAP_EASE.curtain,
        });
        if (label) {
          tl.to(
            label,
            {
              yPercent: 0,
              autoAlpha: 1,
              duration: Math.max(0.28, duration * 0.65),
              ease: GSAP_EASE.editorial,
            },
            duration * 0.35,
          );
        }
      });
    },
    [],
  );

  const reveal = useCallback((moveFocus: boolean) => {
    const curtain = curtainRef.current;
    const label = titleRef.current;

    const emitPageReveal = () => {
      window.dispatchEvent(new Event("signal:page-reveal"));
    };

    const finish = () => {
      if (curtain) gsap.set(curtain, { autoAlpha: 0 });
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

    if (!curtain || prefersReducedMotion()) {
      emitPageReveal();
      finish();
      return;
    }

    const tl = gsap.timeline({ onComplete: finish });
    if (label) {
      tl.to(
        label,
        {
          yPercent: -45,
          autoAlpha: 0,
          duration: 0.28,
          ease: "power2.in",
        },
        0,
      );
    }
    tl.to(
      curtain,
      {
        yPercent: 100,
        duration: DURATION.curtainOut,
        ease: GSAP_EASE.curtain,
      },
      0.06,
    );
    // Start incoming page text reveals as the curtain passes the midline.
    tl.call(emitPageReveal, [], 0.3);
  }, []);

  const navigate = useCallback(
    (href: string, replace = false) => {
      const url = new URL(href, window.location.href);
      const nextPath = url.pathname;
      if (url.origin !== window.location.origin) {
        window.location.assign(url.href);
        return;
      }
      if (nextPath === pathname) {
        if (url.hash) {
          document.querySelector(url.hash)?.scrollIntoView({ behavior: "smooth" });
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
        title: getRouteTitle(nextPath),
        source: "link",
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
      window.dispatchEvent(new Event("signal:menu-close"));
      document.documentElement.dataset.scrollLocked = "true";
      window.dispatchEvent(
        new CustomEvent("signal:scroll-lock", { detail: { locked: true } }),
      );
      coverPromiseRef.current = cover(getRouteTitle(nextPath));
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
          reveal(false);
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
      requestAnimationFrame(() => reveal(pending.source === "link"));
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
        title: getRouteTitle(nextPath),
        source: "history",
        token,
      };
      if (prefersReducedMotion()) {
        coverPromiseRef.current = Promise.resolve();
        return;
      }
      document.documentElement.dataset.routeTransition = "true";
      window.dispatchEvent(new Event("signal:menu-close"));
      document.documentElement.dataset.scrollLocked = "true";
      window.dispatchEvent(
        new CustomEvent("signal:scroll-lock", { detail: { locked: true } }),
      );
      coverPromiseRef.current = cover(getRouteTitle(nextPath), 0.34);
      void coverPromiseRef.current.then(() => {
        if (pendingRef.current?.token !== token) return;
        if (window.location.pathname === previousPathRef.current) reveal(false);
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
        ref={curtainRef}
        className={`route-curtain${visible ? " is-visible" : ""}`}
        aria-hidden="true"
      >
        <span className="route-curtain__folio">
          {site.name} / {site.descriptor}
        </span>
        <div className="route-curtain__center">
          <span className="route-curtain__rule" />
          <span className="route-curtain__title" ref={titleRef}>
            {title}
          </span>
        </div>
        <span className="route-curtain__index">
          {site.city} / Issue 01
        </span>
      </div>
    </TransitionContext.Provider>
  );
}
