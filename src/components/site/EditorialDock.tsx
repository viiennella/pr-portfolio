"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { TransitionLink } from "@/components/site/TransitionLink";
import { HOME_SECTIONS } from "@/lib/motion";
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
  const [activeIdx, setActiveIdx] = useState(0);
  const [hiddenPath, setHiddenPath] = useState<string | null>(null);
  const lastYRef = useRef(0);
  const pauseTimerRef = useRef<number | null>(null);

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

  useEffect(() => {
    lastYRef.current = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastYRef.current;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const footer = document.querySelector<HTMLElement>("footer.site-footer");
        const inFooter = footer
          ? y + window.innerHeight >= footer.offsetTop + 40
          : false;
        const atBottom = maxScroll > 0 && y >= maxScroll - 80;

        // Keep navigation reliably visible at top, throughout the entire footer,
        // and when scrolling upward or pausing. Never hide prematurely inside footer.
        if (y < 90 || inFooter || atBottom) {
          setHiddenPath(null);
        } else if (delta > 10) {
          setHiddenPath(pathname);
        } else if (delta < -6) {
          setHiddenPath(null);
        }

        lastYRef.current = y;
        if (pauseTimerRef.current) window.clearTimeout(pauseTimerRef.current);
        pauseTimerRef.current = window.setTimeout(() => {
          setHiddenPath(null);
        }, 620);

        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (pauseTimerRef.current) window.clearTimeout(pauseTimerRef.current);
    };
  }, [pathname]);

  const current = isHome
    ? HOME_SECTIONS[activeIdx]
    : { number: getRouteIndex(pathname), label: getRouteTitle(pathname) };
  const progress = isHome ? (activeIdx + 1) / HOME_SECTIONS.length : 1;
  const backLink = getContextualBack(pathname);
  const hidden = hiddenPath === pathname;

  return (
    <div className={`editorial-dock-wrap${hidden ? " is-tucked" : ""}`}>
      <nav
        className="editorial-dock"
        aria-label="Section navigation"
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
            className="editorial-dock__route-back"
          >
            ← {backLink.label}
          </TransitionLink>
        )}

        <button
          type="button"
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