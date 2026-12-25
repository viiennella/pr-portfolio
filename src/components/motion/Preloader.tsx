"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { site } from "@/lib/site"

const SESSION_KEY = "signal:preloaded";
const ASSET_CAP_MS = 2200; // generous enough for real plates while staying responsive
const FAILSAFE_MS = 4200;

export interface PreloaderProps {
  ignoreSession?: boolean;
  onComplete?: () => void;
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export function Preloader({
  ignoreSession = false,
  onComplete,
}: PreloaderProps = {}) {
  const root = useRef<HTMLDivElement>(null);
  const skipRef = useRef<(() => void) | null>(null);
  const [mounted, setMounted] = useState(true);
  const [progress, setProgress] = useState({
    done: 0,
    total: 1,
    label: "Setting type",
  });

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    const html = document.documentElement;
    const previousOverflow = document.body.style.overflow;

    const lock = (locked: boolean) =>
      window.dispatchEvent(
        new CustomEvent("signal:scroll-lock", { detail: { locked } }),
      );

    const unlock = () => {
      html.removeAttribute("data-scroll-locked");
      document.body.style.overflow = previousOverflow;
      lock(false);
    };

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* storage unavailable */
      }
      html.classList.add("skip-preloader");
      html.dataset.entryComplete = "true";
      unlock();
      window.dispatchEvent(new Event("signal:entry-complete"));
      onComplete?.();
      setMounted(false);
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    if (!ignoreSession) {
      try {
        seen = sessionStorage.getItem(SESSION_KEY) === "1";
      } catch {
        seen = false;
      }
    }

    if (
      (!ignoreSession && (html.classList.contains("skip-preloader") || seen)) ||
      reduced ||
      getComputedStyle(element).visibility === "hidden"
    ) {
      finish();
      return;
    }

    element.dataset.live = "true";
    html.dataset.scrollLocked = "true";
    document.body.style.overflow = "hidden";
    lock(true);

    const listeners = new AbortController();
    const ctx = gsap.context(() => { }, element);
    const isMobile = window.matchMedia("(max-width: 639px)").matches;

    let introDone = false;
    let assetsReady = false;
    let leaving = false;

    const leave = () => {
      if (!introDone || !assetsReady || leaving || finished) return;
      leaving = true;

      element
        .querySelectorAll<HTMLElement>(".preloader__curtain")
        .forEach((p) => {
          p.dataset.seamActive = "true";
        });

      ctx.add(() => {
        // Stately cinematic exit: masked rise -> quiet ivory dissolve -> center seam -> split curtains parting
        const exitTl = gsap.timeline({ onComplete: finish });
        exitTl
          .to(
            "[data-rise]",
            {
              yPercent: -115,
              duration: isMobile ? 0.45 : 0.58,
              stagger: isMobile ? 0.04 : 0.06,
              ease: "power3.in",
            },
            0.08,
          )
          .to(
            "[data-fade], [data-progress-wrap]",
            {
              autoAlpha: 0,
              duration: 0.36,
              ease: "power2.out",
            },
            0.1,
          )
          .to(
            "[data-dissolve]",
            {
              opacity: 0.62,
              duration: 0.32,
              ease: "power2.out",
            },
            0.22,
          )
          .to(
            "[data-stage]",
            {
              autoAlpha: 0,
              duration: 0.28,
              ease: "power2.inOut",
            },
            0.34,
          )
          .to(
            "[data-seam]",
            {
              scaleY: 1,
              duration: 0.42,
              ease: "expo.out",
            },
            0.32,
          )
          .to(
            "[data-dissolve]",
            {
              opacity: 0,
              duration: 0.26,
              ease: "power1.out",
            },
            0.52,
          )
          .to(
            "[data-seam]",
            {
              autoAlpha: 0,
              duration: 0.22,
              ease: "power2.out",
            },
            0.68,
          )
          .to(
            "[data-curtain-left]",
            {
              xPercent: -101,
              duration: isMobile ? 0.85 : 1.12,
              ease: "expo.inOut",
            },
            0.58,
          )
          .to(
            "[data-curtain-right]",
            {
              xPercent: 101,
              duration: isMobile ? 0.85 : 1.12,
              ease: "expo.inOut",
            },
            0.58,
          );
      });
    };

    ctx.add(() => {
      // Measured, unhurried Vogue-calibre opening beat
      gsap
        .timeline({
          onComplete: () => {
            introDone = true;
            leave();
          },
        })
        .fromTo(
          "[data-rule-x]",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: isMobile ? 0.65 : 0.9,
            ease: "expo.out",
            stagger: 0.12,
          },
          0,
        )
        .fromTo(
          "[data-rise]",
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: isMobile ? 0.85 : 1.15,
            stagger: isMobile ? 0.1 : 0.14,
            ease: "expo.out",
          },
          0.12,
        )
        .fromTo(
          "[data-accent-dash]",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.72,
            ease: "expo.out",
          },
          0.48,
        )
        .fromTo(
          "[data-fade]",
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: "power2.out",
          },
          0.36,
        )
        .to({}, { duration: 0.28 }); // intentional quiet breathing beat before exit

      const setLine = gsap.quickTo("[data-loader-line]", "scaleX", {
        duration: 0.55,
        ease: "power2.out",
      });

      const images = Array.from(document.images).filter(
        (img) => img.loading !== "lazy",
      );
      const total = images.length + 1;
      let done = 0;
      let fontsCounted = false;

      setProgress({ done: 0, total, label: "Setting type" });

      const tick = () => {
        if (finished || listeners.signal.aborted) return;
        done = Math.min(done + 1, total);
        setLine(done / total);
        setProgress({
          done,
          total,
          label: done >= total ? "Ready" : "Loading plates",
        });
        if (done === total) {
          assetsReady = true;
          leave();
        }
      };

      const countFonts = () => {
        if (fontsCounted) return;
        fontsCounted = true;
        tick();
      };

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(countFonts).catch(countFonts);
      } else {
        countFonts();
      }

      images.forEach((img) => {
        if (ignoreSession) delete img.dataset.counted;
        const settle = () => {
          if (img.dataset.counted) return;
          img.dataset.counted = "true";
          tick();
        };
        if (img.complete) {
          settle();
          return;
        }
        const opts = { once: true, signal: listeners.signal };
        img.addEventListener("load", settle, opts);
        img.addEventListener("error", settle, opts);
      });
    });

    const capId = window.setTimeout(() => {
      assetsReady = true;
      leave();
    }, ASSET_CAP_MS);
    const failSafeId = window.setTimeout(finish, FAILSAFE_MS);

    skipRef.current = finish;
    window.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Tab" || event.key === "Escape") finish();
      },
      { signal: listeners.signal },
    );

    return () => {
      window.clearTimeout(capId);
      window.clearTimeout(failSafeId);
      listeners.abort();
      ctx.revert();
      delete element.dataset.live;
      skipRef.current = null;
      if (!finished) unlock();
    };
  }, [ignoreSession, onComplete]);

  if (!mounted) return null;

  const pct =
    progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;

  return (
    <div
      ref={root}
      className="preloader"
      role="dialog"
      aria-modal="true"
      aria-label={`Loading ${site.name} portfolio`}
    >
      <span className="sr-only-live" aria-live="polite">
        {progress.done >= progress.total
          ? `${site.name} portfolio is ready.`
          : `Loading ${site.name}: ${progress.done} of ${progress.total} resources ready.`}
      </span>

      <div
        className="preloader__curtain preloader__curtain--left"
        data-curtain-left
        aria-hidden="true"
      />
      <div
        className="preloader__curtain preloader__curtain--right"
        data-curtain-right
        aria-hidden="true"
      />
      <div className="preloader__dissolve" data-dissolve aria-hidden="true" />
      <div className="preloader__seam" data-seam aria-hidden="true">
        <span className="preloader__seam-accent" />
      </div>

      <div className="preloader__stage" data-stage>
        <header className="preloader__folio" aria-hidden="true">
          <p className="preloader__meta" data-fade>
            <span className="preloader__meta-long">
              PR &amp; cultural communications
            </span>
            <span className="preloader__meta-short">Communications</span>
          </p>
          <p className="preloader__meta" data-fade>
            <span className="preloader__sky-tick" />
            <span className="preloader__meta-city">{site.location}</span>
          </p>
          <span className="preloader__rule-top" data-rule-x />
        </header>

        <main className="preloader__center" aria-hidden="true">
          <div className="preloader__edition-mark" data-fade>
            <span className="preloader__issue-num">Portfolio</span>
            <span>{site.year}</span>
          </div>

          <div className="preloader__masthead">
            <div className="preloader__name-top">
              <span className="preloader__mask preloader__first">
                <span data-rise>{site.firstName}</span>
              </span>
              <span className="preloader__mask preloader__last">
                <span data-rise>{site.lastName}</span>
              </span>
            </div>
            <div className="preloader__sub-row">
              <span className="preloader__edition-dash" data-accent-dash />
              <span className="preloader__sub-title" data-fade>
                Make the story matter.
              </span>
            </div>
          </div>
        </main>

        <footer className="preloader__foot">
          <span className="preloader__rule-bottom" data-rule-x aria-hidden="true" />
          <div className="preloader__foot-left" data-fade aria-hidden="true">
            <p className="preloader__tagline">
              Open to internships &amp; entry-level roles
            </p>
            <span className="preloader__divider-dot" />
            <span className="preloader__status-readout">
              <span>{progress.label}</span>
              <span className="preloader__status-fraction">
                {progress.done === 0
                  ? "—"
                  : `${pad2(progress.done)} / ${pad2(progress.total)} · ${pct}%`}
              </span>
            </span>
          </div>

          <button
            className="preloader__skip"
            type="button"
            onClick={() => skipRef.current?.()}
          >
            Skip intro
          </button>
        </footer>
      </div>

      <div
        className="preloader__progress-track"
        data-progress-wrap
        aria-hidden="true"
      >
        <span className="preloader__progress-bar" data-loader-line />
      </div>
    </div>
  );
}
