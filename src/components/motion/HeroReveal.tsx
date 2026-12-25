"use client";
import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";



gsap.registerPlugin(useGSAP);



export function HeroReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const { contextSafe } = useGSAP({ scope: root });
  useEffect(() => {
    const reveal = contextSafe(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const lines =
        root.current?.querySelectorAll<HTMLElement>("[data-hero-line]");
      const image = root.current?.querySelector<HTMLElement>(
        "[data-hero-image-frame]",
      );
      const timeline = gsap.timeline();
      if (lines?.length) {
        timeline.fromTo(
          lines,
          { yPercent: 112, autoAlpha: 0.7 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 1.15,
            ease: "expo.out",
            stagger: 0.08,
          },
        );
      }
      if (image) {
        timeline.fromTo(
          image,
          { clipPath: "inset(100% 0% 0% 0%)", scale: 1.14, scrollTrigger: "parallax" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 1.28,
            ease: "expo.inOut",
            yPercent: 7,
          },
          "-=0.58",
        );
      }
    });
    if (document.documentElement.dataset.entryComplete === "true") reveal();
    else
      window.addEventListener("signal:entry-complete", reveal, { once: true });
    return () => window.removeEventListener("signal:entry-complete", reveal);
  }, [contextSafe]);
  return <div ref={root}>{children}</div>;
}
