"use client";
import { TransitionLink } from "@/components/site/TransitionLink";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import Image from "next/image";
export function SiteHeader() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastY;
      if (Math.abs(delta) > 7 && currentY > 120 && !menuOpen) {
        setHidden(delta > 0);
      } else if (currentY < 80 || menuOpen) {
        setHidden(false);
      }
      lastY = currentY;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };
    const onMenuOpen = () => setMenuOpen(true);
    const onMenuClose = () => setMenuOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("signal:menu-open", onMenuOpen);
    window.addEventListener("signal:menu-close", onMenuClose);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("signal:menu-open", onMenuOpen);
      window.removeEventListener("signal:menu-close", onMenuClose);
    };
  }, [menuOpen]);
  return (
    <header
      ref={headerRef}
      className={`site-header site-container${hidden ? " is-hidden" : ""}`}
    >
      <TransitionLink
        className="site-header__brand"
        href="/"
        aria-label={`${site.name}, front page`}
      >
        {site.name}
      </TransitionLink>
      <Image
        src="/images/hero/portrait.avif"
        width={20}
        height={20}
        alt="logo"
      />
      <button
        className="site-header__menu"
        type="button"
        aria-haspopup="dialog"
        aria-controls="contents-dialog"
        aria-expanded={menuOpen}
        onClick={() => window.dispatchEvent(new Event("signal:menu-open"))}
      >
        Menu <span aria-hidden="true">{menuOpen ? "×" : "+"}</span>
      </button>
    </header>
  );
}
