"use client";
import { TransitionLink } from "@/components/site/TransitionLink";
import { site } from "@/lib/site";
import { LocalClock } from "./LocalClock";

export function SiteHeader() {
  return (
    <header
      className={`site-header`}
    >
      <div className="site-container">
        <TransitionLink
          className="site-header__brand"
          href="/"
          aria-label={`${site.name}, front page`}
        >
          {site.name}
        </TransitionLink>

        <div className="site-header__meta">
          <span className="site-header__city">Colombo</span>
          <span className="site-header__meta-country">, Sri Lanka.</span>
          <span className="site-header__meta-sep" aria-hidden="true" />
          <LocalClock />
        </div>
      </div>
    </header>
  );
}
