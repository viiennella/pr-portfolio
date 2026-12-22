"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
const SESSION_KEY = "signal:preloaded";
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const skipRef = useRef<(() => void) | null>(null);
  const [showSkip, setShowSkip] = useState(false);
  const [mounted, setMounted] = useState(true);
  const { contextSafe } = useGSAP({ scope: root });
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const html = document.documentElement;
    const previousOverflow = document.body.style.overflow;
    const alreadySkipped = html.classList.contains("skip-preloader");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const markComplete = () => {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* storage can be unavailable */
      }
      html.classList.add("skip-preloader");
      html.dataset.entryComplete = "true";
      html.removeAttribute("data-scroll-locked");
      document.body.style.overflow = previousOverflow;
      window.dispatchEvent(
        new CustomEvent("signal:scroll-lock", { detail: { locked: false } }),
      );
      window.dispatchEvent(new Event("signal:entry-complete"));
      setMounted(false);
    };
    if (alreadySkipped || reduced) {
      markComplete();
      return;
    }
    html.dataset.scrollLocked = "true";
    document.body.style.overflow = "hidden";
    window.dispatchEvent(
      new CustomEvent("signal:scroll-lock", { detail: { locked: true } }),
    );
    let finished = false;
    let failSafeId = 0;
    let skipRevealId = 0;
    let timeline: gsap.core.Timeline | null = null;
    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(failSafeId);
      window.clearTimeout(skipRevealId);
      markComplete();
    };
    const skip = contextSafe(() => {
      if (finished) return;
      if (timeline) timeline.progress(1);
      else finish();
    });
    skipRef.current = skip;
    const start = contextSafe(() => {
      const mark = element.querySelector<HTMLElement>("[data-loader-mark]");
      const line = element.querySelector<HTMLElement>("[data-loader-line]");
      const number = element.querySelector<HTMLElement>("[data-loader-number]");
      const wipe = element.querySelector<HTMLElement>("[data-loader-wipe]");
      const counter = { value: 0 };
      if (!mark || !line || !number || !wipe) {
        finish();
        return;
      }
      gsap.set(wipe, { yPercent: 100 });
      timeline = gsap.timeline({ paused: true, onComplete: finish });
      timeline
        .fromTo(
          mark,
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.62, ease: "power3.out" },
          0,
        )
        .fromTo(
          line,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 1.35, ease: "power2.inOut" },
          0.18,
        )
        .to(
          counter,
          {
            value: 100,
            duration: 1.55,
            ease: "none",
            onUpdate: () => {
              number.textContent = String(Math.round(counter.value)).padStart(
                3,
                "0",
              );
            },
          },
          0.12,
        )
        .to(
          mark,
          { y: -8, autoAlpha: 0.72, duration: 0.28, ease: "power2.in" },
          1.34,
        )
        .to(wipe, { yPercent: 0, duration: 0.42, ease: "power3.inOut" }, 1.52)
        .to(
          wipe,
          { yPercent: -100, duration: 0.56, ease: "power3.inOut" },
          1.96,
        );
      timeline.play(0);
      // The image never gates this timeline. It can continue decoding behind the reveal.
      // The fixed intro duration plus the fail-safe prevents a slow asset from trapping the visitor.
    });
    skipRevealId = window.setTimeout(() => setShowSkip(true), 1200);
    failSafeId = window.setTimeout(() => {
      if (finished) return;
      timeline?.kill();
      finish();
    }, 3200);
    start();
    return () => {
      window.clearTimeout(failSafeId);
      window.clearTimeout(skipRevealId);
      timeline?.kill();
      skipRef.current = null;
      if (!finished) {
        html.removeAttribute("data-scroll-locked");
        document.body.style.overflow = previousOverflow;
        window.dispatchEvent(
          new CustomEvent("signal:scroll-lock", { detail: { locked: false } }),
        );
      }
    };
  }, [contextSafe]);
  if (!mounted) return null;
  return (
    <div
      ref={root}
      className="preloader"
      role="status"
      aria-label="Opening The Signal Edition"
    >
      <div className="preloader__content">
        <p className="preloader__issue">
          Independent public relations / [CITY]
        </p>
        <div className="preloader__mark display-blackletter" data-loader-mark>
          THE SIGNAL EDITION
        </div>
        <div className="preloader__bottom">
          <span className="preloader__label">A study in public attention</span>
          <span className="preloader__number" data-loader-number>
            000
          </span>
        </div>
        <div className="preloader__line">
          <span data-loader-line />
        </div>
      </div>
      <div className="preloader__wipe" data-loader-wipe aria-hidden="true" />
      {showSkip && (
        <button
          className="preloader__skip"
          type="button"
          onClick={() => skipRef.current?.()}
        >
          Skip intro <span aria-hidden="true">↗</span>
        </button>
      )}
    </div>
  );
}
