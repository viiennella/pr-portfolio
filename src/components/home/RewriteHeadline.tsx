"use client";

import { useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  original: string;
  rewritten: string;
  level?: "h1" | "h2";
  headingId?: string;
  className?: string;
  label?: string;
};

export function RewriteHeadline({
  original,
  rewritten,
  level = "h2",
  headingId,
  className = "",
  label = "The rewrite",
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const Heading = level;

  useGSAP(() => {
    const element = root.current;
    const strike = element?.querySelector<SVGPathElement>("[data-rewrite-strike]");
    if (!element || !strike) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const length = strike.getTotalLength();
    gsap.set(strike, {
      strokeDasharray: length,
      strokeDashoffset: reduced ? 0 : length,
    });

    if (reduced) return;

    const tween = gsap.to(strike, {
      strokeDashoffset: 0,
      duration: 0.9,
      ease: "power2.inOut",
      paused: true,
    });

    const trigger = ScrollTrigger.create({
      trigger: element,
      start: "top 88%",
      once: true,
      onEnter: () => tween.play(),
    });

    let disposed = false;
    void document.fonts.ready.then(() => {
      if (!disposed) ScrollTrigger.refresh();
    });
    const resizeObserver = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(() => ScrollTrigger.refresh())
      : null;
    resizeObserver?.observe(element);

    return () => {
      disposed = true;
      resizeObserver?.disconnect();
      trigger.kill();
      tween.kill();
    };
  }, { scope: root });

  return (
    <div className={`rewrite-headline ${className}`} ref={root}>
      <p className="rewrite-headline__label">{label}</p>
      <div className="rewrite-headline__original">
        <s>{original}</s>
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
          <path
            data-rewrite-strike
            d="M10 58 C 190 40, 300 75, 470 52 S 770 42, 990 55"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="1000"
            strokeDashoffset="1000"
          />
        </svg>
      </div>
      <Heading id={headingId} className="rewrite-headline__rewritten">{rewritten}</Heading>
    </div>
  );
}
