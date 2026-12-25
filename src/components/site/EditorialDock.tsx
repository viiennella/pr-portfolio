"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { TransitionLink } from "@/components/site/TransitionLink";
import { DURATION, HOME_SECTIONS } from "@/lib/motion";
import { getRouteTitle } from "@/lib/route-titles";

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

export function EditorialDock() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const wrapRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [footerHiddenPath, setFooterHiddenPath] = useState<string | null>(null);

  // Observe actual footer boundary accounting for the dock's vertical band (~76px from bottom)
  useEffect(() => {
    const footer = document.querySelector<HTMLElement>("footer.site-footer");
    if (!footer) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setFooterHiddenPath(entry.isIntersecting ? pathname : null);
      },
      {
        root: null,
        rootMargin: "0px 0px -76px 0px",
        threshold: 0,
      },
    );

    io.observe(footer);
    return () => io.disconnect();
  }, [pathname]);

  const hidden = footerHiddenPath === pathname;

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

    return () => {
      tweenRef.current?.kill();
    };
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