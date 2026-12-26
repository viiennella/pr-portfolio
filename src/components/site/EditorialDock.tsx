"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { TransitionLink } from "@/components/site/TransitionLink";
import { DURATION, HOME_SECTIONS } from "@/lib/motion";
import { getRouteTitle } from "@/lib/route-titles";

const TOP_ZONE_PX = 60;
const SCROLL_THRESHOLD = 12;
const IDLE_HIDE_MS = 2500;

function getRouteIndex(pathname: string) {
  if (pathname.startsWith("/concepts")) return "02";
  if (pathname.startsWith("/writing")) return "03";
  if (pathname.startsWith("/record")) return "04";
  if (pathname.startsWith("/contact")) return "05";
  return "01";
}

function getContextualBack(pathname: string): { href: string; label: string } {
  if (pathname.startsWith("/concepts/")) {
    return { href: "/concepts", label: "Studies" };
  }
  if (pathname.startsWith("/writing/")) {
    return { href: "/writing", label: "Journal" };
  }
  return { href: "/", label: "Cover" };
}

/**
 * Predictive EditorialDock visibility state machine:
 * Priority order:
 *   1. Contents Menu open        -> always hidden
 *   2. Footer boundary hit       -> always hidden
 *   3. At the top (y <= 60px)    -> always visible (never auto-hides so visitors can change pages)
 *   4. Dock hovered / focused    -> always visible (cancels idle timer)
 *   5. Scroll down > 12px        -> hidden
 *   6. Scroll up > 12px          -> visible (starts 2.5s idle timer)
 *   7. Idle >= 2.5s (y > 60px)   -> auto-hides cleanly
 */
export function EditorialDock() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const wrapRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const lastYRef = useRef(0);
  const accumDeltaRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hidden, setHidden] = useState(false);

  const flagsRef = useRef({
    inFooter: false,
    menuOpen: false,
    atTop: true,
    hovered: false,
    focused: false,
    scrollHidden: false,
    idleHidden: false,
  });

  const clearIdleTimer = useCallback(() => {
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  }, []);

  const syncVisibility = useCallback(() => {
    const f = flagsRef.current;
    const nextHidden =
      f.menuOpen ||
      f.inFooter ||
      (!f.atTop && !f.hovered && !f.focused && (f.scrollHidden || f.idleHidden));
    setHidden((prev) => (prev === nextHidden ? prev : nextHidden));
  }, []);

  const scheduleIdleHide = useCallback(() => {
    clearIdleTimer();
    const f = flagsRef.current;
    // Never auto-hide while at the top of the page, in menu/footer, or interacted with
    if (f.atTop || f.menuOpen || f.inFooter || f.hovered || f.focused) return;
    idleTimerRef.current = window.setTimeout(() => {
      idleTimerRef.current = null;
      const cur = flagsRef.current;
      if (cur.atTop || cur.menuOpen || cur.inFooter || cur.hovered || cur.focused) {
        return;
      }
      cur.idleHidden = true;
      syncVisibility();
    }, IDLE_HIDE_MS);
  }, [clearIdleTimer, syncVisibility]);

  // Route entry: reset transient flags and stay visible at the top
  useEffect(() => {
    const f = flagsRef.current;
    const y = window.scrollY;
    f.inFooter = false;
    f.menuOpen = false;
    f.atTop = y <= TOP_ZONE_PX;
    f.scrollHidden = false;
    f.idleHidden = false;
    f.hovered = false;
    f.focused = false;
    lastYRef.current = y;
    accumDeltaRef.current = 0;
    const raf = window.requestAnimationFrame(() => {
      syncVisibility();
      if (!f.atTop) {
        scheduleIdleHide();
      } else {
        clearIdleTimer();
      }
    });
    return () => {
      window.cancelAnimationFrame(raf);
      clearIdleTimer();
    };
  }, [pathname, clearIdleTimer, scheduleIdleHide, syncVisibility]);

  // Coordinate with full-screen Contents Menu open/close/handoff
  useEffect(() => {
    const onMenuOpen = () => {
      flagsRef.current.menuOpen = true;
      clearIdleTimer();
      syncVisibility();
    };
    const onMenuClose = () => {
      flagsRef.current.menuOpen = false;
      flagsRef.current.idleHidden = false;
      syncVisibility();
      scheduleIdleHide();
    };
    window.addEventListener("signal:menu-open", onMenuOpen);
    window.addEventListener("signal:menu-close", onMenuClose);
    window.addEventListener("signal:menu-closed", onMenuClose);
    window.addEventListener("signal:menu-handoff", onMenuOpen);
    return () => {
      window.removeEventListener("signal:menu-open", onMenuOpen);
      window.removeEventListener("signal:menu-close", onMenuClose);
      window.removeEventListener("signal:menu-closed", onMenuClose);
      window.removeEventListener("signal:menu-handoff", onMenuOpen);
    };
  }, [clearIdleTimer, scheduleIdleHide, syncVisibility]);

  // Observe actual footer boundary accounting for the dock's vertical band (~76px from bottom)
  useEffect(() => {
    const footer = document.querySelector<HTMLElement>("footer.site-footer");
    if (!footer) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        const f = flagsRef.current;
        f.inFooter = entry.isIntersecting;
        if (entry.isIntersecting) {
          clearIdleTimer();
        } else {
          f.idleHidden = false;
          scheduleIdleHide();
        }
        syncVisibility();
      },
      {
        root: null,
        rootMargin: "0px 0px -76px 0px",
        threshold: 0,
      },
    );

    io.observe(footer);
    return () => io.disconnect();
  }, [pathname, clearIdleTimer, scheduleIdleHide, syncVisibility]);

  // Intentional directional scroll detection with threshold accumulator
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastYRef.current;
        lastYRef.current = y;

        // Reset accumulator whenever scroll direction reverses
        if (
          (delta > 0 && accumDeltaRef.current < 0) ||
          (delta < 0 && accumDeltaRef.current > 0)
        ) {
          accumDeltaRef.current = 0;
        }
        accumDeltaRef.current += delta;

        const f = flagsRef.current;
        f.atTop = y <= TOP_ZONE_PX;

        if (f.menuOpen || f.inFooter) {
          ticking = false;
          return;
        }

        if (f.atTop) {
          accumDeltaRef.current = 0;
          f.scrollHidden = false;
          f.idleHidden = false;
          clearIdleTimer();
          syncVisibility();
        } else if (accumDeltaRef.current > SCROLL_THRESHOLD) {
          accumDeltaRef.current = 0;
          f.scrollHidden = true;
          clearIdleTimer();
          syncVisibility();
        } else if (accumDeltaRef.current < -SCROLL_THRESHOLD) {
          accumDeltaRef.current = 0;
          f.scrollHidden = false;
          f.idleHidden = false;
          syncVisibility();
          scheduleIdleHide();
        } else {
          scheduleIdleHide();
        }

        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [clearIdleTimer, scheduleIdleHide, syncVisibility]);

  // Deliberate, silky GSAP hide/reveal motion (~0.72s hide / ~0.78s reveal)
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    tweenRef.current?.kill();

    if (reduced) {
      gsap.set(el, { y: hidden ? 44 : 0, autoAlpha: hidden ? 0 : 1 });
      return;
    }

    tweenRef.current = gsap.to(el, {
      y: hidden ? 44 : 0,
      autoAlpha: hidden ? 0 : 1,
      duration: hidden ? DURATION.dockHide : DURATION.dockReveal,
      ease: hidden ? "power2.inOut" : "power3.out",
      overwrite: "auto",
      onComplete: () => {
        tweenRef.current = null;
      },
    });
  }, [hidden]);

  // Track active homepage section
  useEffect(() => {
    if (!isHome) return;
    const elements = HOME_SECTIONS.map((s) =>
      document.getElementById(s.id),
    ).filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = HOME_SECTIONS.findIndex((s) => s.id === entry.target.id);
            if (idx !== -1) setActiveIdx(idx);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0 },
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  const handlePointerEnter = () => {
    flagsRef.current.hovered = true;
    flagsRef.current.idleHidden = false;
    clearIdleTimer();
    syncVisibility();
  };

  const handlePointerLeave = () => {
    flagsRef.current.hovered = false;
    scheduleIdleHide();
  };

  const handleFocusCapture = () => {
    flagsRef.current.focused = true;
    flagsRef.current.idleHidden = false;
    clearIdleTimer();
    syncVisibility();
  };

  const handleBlurCapture = (event: React.FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      flagsRef.current.focused = false;
      scheduleIdleHide();
    }
  };

  const current = isHome
    ? HOME_SECTIONS[activeIdx]
    : { number: getRouteIndex(pathname), label: getRouteTitle(pathname) };
  const progress = isHome ? (activeIdx + 1) / HOME_SECTIONS.length : 1;
  const backLink = getContextualBack(pathname);

  return (
    <div
      ref={wrapRef}
      className={`editorial-dock-wrap${hidden ? " is-tucked" : ""}`}
      aria-hidden={hidden ? true : undefined}
    >
      <nav
        className="editorial-dock"
        aria-label="Section navigation"
        aria-hidden={hidden ? true : undefined}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocusCapture={handleFocusCapture}
        onBlurCapture={handleBlurCapture}
      >
        <span
          className="editorial-dock__progress"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />

        <div className="editorial-dock__current">
          <span className="editorial-dock__num">{current.number}</span>
          <span className="editorial-dock__label-mask">
            <span
              key={`${pathname}-${current.number}`}
              className="editorial-dock__label"
            >
              {current.label}
            </span>
          </span>
        </div>

        {isHome ? (
          <div className="editorial-dock__sections">
            {HOME_SECTIONS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                tabIndex={hidden ? -1 : undefined}
                className={`editorial-dock__step${idx === activeIdx ? " is-active" : ""}`}
                onClick={() =>
                  document
                    .getElementById(s.id)
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                aria-label={`Jump to ${s.number} ${s.label}`}
                aria-current={idx === activeIdx ? "location" : undefined}
              >
                {s.number}
              </button>
            ))}
          </div>
        ) : (
          <TransitionLink
            href={backLink.href}
            tabIndex={hidden ? -1 : undefined}
            className="editorial-dock__route-back"
          >
            ← {backLink.label}
          </TransitionLink>
        )}

        <button
          type="button"
          tabIndex={hidden ? -1 : undefined}
          className="editorial-dock__menu-btn"
          onClick={() => window.dispatchEvent(new Event("signal:menu-open"))}
        >
          <span>Menu</span>
          <span className="editorial-dock__menu-plus" aria-hidden="true">
            +
          </span>
        </button>
      </nav>
    </div>
  );
}