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
import { GSAP_EASE } from "@/lib/motion";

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
  source: "link" | "history";
  token: number;
};

/**
 * Ivory Paper Cross-Dissolve + Hairline Wipe
 * Quiet matte ivory veil fades in while a single thin emerald leading rule
 * traces horizontally across the frame; outgoing content drifts gently upward.
 */
export function RouteTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const veilRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLSpanElement>(null);
  const busyRef = useRef(false);
  const tokenRef = useRef(0);
  const pendingRef = useRef<Pending | null>(null);
  const coverPromiseRef = useRef<Promise<void>>(Promise.resolve());
  const previousPathRef = useRef(pathname);
  const [visible, setVisible] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const cover = useCallback((duration = 0.36) => {
    setVisible(true);
    setIsTransitioning(true);
    const veil = veilRef.current;
    const rule = ruleRef.current;
    const shell = document.querySelector<HTMLElement>("#main-content");
    if (!veil) return Promise.resolve();

    gsap.killTweensOf([veil, rule, shell].filter(Boolean));
    gsap.set(veil, { autoAlpha: 0 });
    if (rule) {
      gsap.set(rule, { scaleX: 0, transformOrigin: "left center", autoAlpha: 1 });
    }

    return new Promise<void>((resolve) => {
      const tl = gsap.timeline({ onComplete: resolve });
      if (shell) {
        tl.to(
          shell,
          { y: -12, opacity: 0.45, duration: duration * 0.9, ease: "power2.in" },
          0,
        );
      }
      tl.to(
        veil,
        {
          autoAlpha: 1,
          duration,
          ease: GSAP_EASE.fine,
        },
        0,
      );
      if (rule) {
        tl.to(
          rule,
          {
            scaleX: 1,
            duration: duration * 1.05,
            ease: GSAP_EASE.editorial,
          },
          0.04,
        );
      }
    });
  }, []);

  const reveal = useCallback((moveFocus: boolean) => {
    const veil = veilRef.current;
    const rule = ruleRef.current;
    const shell = document.querySelector<HTMLElement>("#main-content");

    const emitPageReveal = () => {
      window.dispatchEvent(new Event("signal:page-reveal"));
    };

    const finish = () => {
      if (veil) gsap.set(veil, { autoAlpha: 0 });
      if (rule) gsap.set(rule, { scaleX: 0, autoAlpha: 0 });
      if (shell) gsap.set(shell, { clearProps: "transform,opacity" });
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

    if (!veil || prefersReducedMotion()) {
      emitPageReveal();
      finish();
      return;
    }

    if (shell) {
      gsap.set(shell, { y: 14, opacity: 0.72 });
    }
    if (rule) {
      gsap.set(rule, { transformOrigin: "right center" });
    }

    const tl = gsap.timeline({ onComplete: finish });
    if (rule) {
      tl.to(
        rule,
        {
          scaleX: 0,
          autoAlpha: 0.4,
          duration: 0.36,
          ease: GSAP_EASE.editorial,
        },
        0,
      );
    }
    tl.to(
      veil,
      {
        autoAlpha: 0,
        duration: 0.46,
        ease: GSAP_EASE.fine,
      },
      0.04,
    );
    if (shell) {
      tl.to(
        shell,
        {
          y: 0,
          opacity: 1,
          duration: 0.56,
          ease: GSAP_EASE.editorial,
        },
        0.04,
      );
    }
    tl.call(emitPageReveal, [], 0.14);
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
        window.dispatchEvent(new Event("signal:menu-close"));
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
      // Handoff cleanly from ContentsMenu without running two competing curtains.
      window.dispatchEvent(new Event("signal:menu-handoff"));
      document.documentElement.dataset.scrollLocked = "true";
      window.dispatchEvent(
        new CustomEvent("signal:scroll-lock", { detail: { locked: true } }),
      );
      coverPromiseRef.current = cover(0.36);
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
        source: "history",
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
      coverPromiseRef.current = cover(0.28);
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
        ref={veilRef}
        className={`route-veil${visible ? " is-visible" : ""}`}
        aria-hidden="true"
      >
        <span ref={ruleRef} className="route-veil__rule" />
      </div>
    </TransitionContext.Provider>
  );
}
