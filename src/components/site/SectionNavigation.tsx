"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/site";
import { TransitionLink } from "@/components/site/TransitionLink";

const homeSections = [
  { id: "home-hero", label: "Opening" },
  { id: "manifesto", label: "Point of view" },
  { id: "services", label: "Practice" },
  { id: "dossiers", label: "Dossiers" },
  { id: "evidence", label: "Evidence" },
  { id: "journal", label: "Journal" },
  { id: "invitation", label: "Contact" },
] as const;

export function SectionNavigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState("home-hero");

  const activeRoute = useMemo(() => {
    if (pathname.startsWith("/concepts")) return "/concepts";
    if (pathname.startsWith("/writing")) return "/writing";
    if (pathname.startsWith("/record")) return "/record";
    if (pathname.startsWith("/contact")) return "/contact";
    return "/";
  }, [pathname]);

  useEffect(() => {
    if (!isHome) return;

    const sections = homeSections
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-22% 0px -48% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [isHome]);

  return (
    <nav
      className="section-navigation"
      aria-label={isHome ? "Homepage sections" : "Main navigation"}
    >
      <div className="section-navigation__inner">
        <span className="section-navigation__edition" aria-hidden="true">
          SIGNAL / 001
        </span>

        <div className="section-navigation__links">
          {isHome
            ? homeSections.map((section, index) => {
                const active = activeSection === section.id;

                return (
                  <a
                    href={`#${section.id}`}
                    key={section.id}
                    className={`section-navigation__link${
                      active ? " is-active" : ""
                    }`}
                    aria-current={active ? "location" : undefined}
                  >
                    <span className="section-navigation__number">
                      0{index + 1}
                    </span>
                    <span>{section.label}</span>
                  </a>
                );
              })
            : navigation.map((item) => {
                const active = activeRoute === item.href;

                return (
                  <TransitionLink
                    href={item.href}
                    key={item.href}
                    className={`section-navigation__link${
                      active ? " is-active" : ""
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    <span className="section-navigation__number">
                      {item.number}
                    </span>
                    <span>{item.label}</span>
                  </TransitionLink>
                );
              })}
        </div>

        <a
          className="section-navigation__top"
          href="#main-content"
          aria-label="Return to the top of the page"
        >
          TOP ↑
        </a>
      </div>
    </nav>
  );
}
