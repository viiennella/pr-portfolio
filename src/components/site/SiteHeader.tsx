"use client";
import { useEffect, useState } from "react";
import { TransitionLink } from "@/components/site/TransitionLink";
import { site } from "@/lib/site";
import { LocalClock } from "./LocalClock";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="site-container">
        <TransitionLink
          className="site-header__brand"
          href="/"
          aria-label={`${site.name}, cover`}
        >
          {site.name}
        </TransitionLink>

        <TransitionLink
          className="site-header__monogram monogram-mark"
          href="/"
          aria-label={`${site.name} monogram — return to cover`}
        >
          {site.monogram}
        </TransitionLink>

        <div className="site-header__meta">
          <span className="site-header__meta-city">{site.city}</span>
          <span className="site-header__meta-country">, {site.country}</span>
          <span className="site-header__sep" aria-hidden="true" />
          <LocalClock />
        </div>
      </div>
    </header>
  );
}
