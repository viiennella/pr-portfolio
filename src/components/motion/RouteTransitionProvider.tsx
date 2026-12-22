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
import { getRouteTitle } from "@/lib/route-titles";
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
  const busyRef = useRef(false);
  const tokenRef = useRef(0);
  const pendingRef = useRef<Pending | null>(null);
  const coverPromiseRef = useRef<Promise<void>>(Promise.resolve());
  const previousPathRef = useRef(pathname);
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState("The Signal Edition");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const cover = useCallback((nextTitle: string, duration = 1) => {
    setTitle(nextTitle);
    setVisible(true);
    setIsTransitioning(true);
    const curtain = curtainRef.current;
    if (!curtain) return Promise.resolve();
    gsap.killTweensOf(curtain);
    gsap.set(curtain, { y: 0, yPercent: -100, autoAlpha: 1 });
    return new Promise<void>((resolve) => {
      gsap.to(curtain, {
        yPercent: 0,
        duration,
        ease: "power3.inOut",
        onComplete: resolve,
      });
    });
  }, []);
  const reveal = useCallback((moveFocus: boolean) => {
    const curtain = curtainRef.current;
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
      finish();
      return;
    }
    gsap.to(curtain, {
      yPercent: 100,
      duration: 1,
      ease: "power3.inOut",
      onComplete: finish,
    });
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
        if (replace) router.replace(href);
        else router.push(href);
        return;
      }
      if (busyRef.current) return; // Ignore rapid repeat clicks; never queue stale navigation.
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
        // A route chunk can still fail even though this branch has no curtain.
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
      // If the route fails to commit (offline / chunk error), reveal and unlock rather than trapping.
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
      // A back/forward action may happen during another transition. Re-cover from the current state.
      coverPromiseRef.current = cover(getRouteTitle(nextPath), 0.22);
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
          THE SIGNAL EDITION / MOVING THE STORY
        </span>
        <span className="route-curtain__title display-blackletter">
          {title}
        </span>
        <span className="route-curtain__index">[YOUR NAME] / ISSUE 001</span>
      </div>
    </TransitionContext.Provider>
  );
}
