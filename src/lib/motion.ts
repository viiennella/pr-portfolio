import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export const EASE_CURTAIN = "cubic-bezier(0.76, 0, 0.24, 1)";
export const EASE_EDITORIAL = "cubic-bezier(0.16, 1, 0.3, 1)";
export const EASE_FINE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const GSAP_EASE = {
  curtain: "power4.inOut",
  folioIn: "power4.inOut",
  folioOut: "expo.out",
  editorial: "expo.out",
  editorialInOut: "expo.inOut",
  fine: "power3.out",
} as const;

export const DURATION = {
  micro: 0.28,
  reveal: 0.96,
  plate: 1.04,
  rule: 0.86,
  fade: 0.76,
  curtainIn: 0.62,
  curtainOut: 0.72,
  /** Cinematic Aperture Turn (~1.44s total deliberate editorial rhythm) */
  transitionCover: 0.62,
  transitionReveal: 0.68,
  /** EditorialDock deliberate hide/reveal rhythm */
  dockHide: 0.72,
  dockReveal: 0.78,
  /** Journal & Studies cinematic tab switching rhythm */
  tabOut: 0.24,
  tabIn: 0.48,
  tabIndicator: 0.38,
  tabStagger: 0.05,
  stagger: 0.06,
} as const;

export type ReplayConfig = {
  fromVars: gsap.TweenVars;
  toVars: gsap.TweenVars;
  /** Optional resting clean styles applied on completion (e.g. clearProps or clipPath: "none") */
  restVars?: gsap.TweenVars;
  /** Inline CSS properties owned by this reveal, cleared safely on unmount */
  ownedProps?: string;
  /** Skip setting initial hidden state when hero entry timeline owns first play */
  deferInitialSet?: boolean;
};

function isRouteTransitionActive() {
  return Boolean(document.documentElement.dataset.routeTransition);
}

/**
 * Single-trigger flicker-free ScrollTrigger replay engine shared across all pages.
 * - Strictly decoupled from route transitions: never resets or replays elements while
 *   a route transition is active (`data-route-transition`).
 * - Tracks `isRevealed` state so refreshes and small scroll reversals NEVER restart or flash.
 * - Resets strictly when the element is genuinely off-screen (> 36px past top or bottom edge).
 * - Clears animation-owned inline properties via `restVars` on completion and on unmount
 *   so settled typography and media carry zero stale GSAP styles.
 */
export function createReplayTrigger(
  el: HTMLElement,
  {
    fromVars,
    toVars,
    restVars,
    ownedProps,
    deferInitialSet = false,
  }: ReplayConfig,
) {
  let isRevealed = deferInitialSet;
  let activeTween: gsap.core.Tween | null = null;
  let pendingRevealListener: (() => void) | null = null;

  const removePendingReveal = () => {
    if (!pendingRevealListener) return;
    window.removeEventListener("signal:page-reveal", pendingRevealListener);
    window.removeEventListener(
      "signal:route-transition-done",
      pendingRevealListener,
    );
    pendingRevealListener = null;
  };

  if (!deferInitialSet) {
    gsap.set(el, fromVars);
  }

  const isGenuinelyOffScreen = () => {
    const rect = el.getBoundingClientRect();
    return rect.bottom <= -36 || rect.top >= window.innerHeight + 36;
  };

  const play = () => {
    removePendingReveal();
    if (isRevealed && !activeTween) return;
    isRevealed = true;
    activeTween?.kill();
    activeTween = gsap.fromTo(el, fromVars, {
      ...toVars,
      overwrite: "auto",
      onComplete: () => {
        activeTween = null;
        if (restVars) {
          gsap.set(el, restVars);
        } else if (ownedProps) {
          gsap.set(el, { clearProps: ownedProps });
        }
      },
    });
  };

  const reset = () => {
    // Route transitions must never reset visible or mounted page content
    if (isRouteTransitionActive()) return;
    if (!isGenuinelyOffScreen()) return;
    removePendingReveal();
    isRevealed = false;
    activeTween?.kill();
    activeTween = null;
    gsap.set(el, fromVars);
  };

  const trigger = ScrollTrigger.create({
    trigger: el,
    start: "top 92%",
    end: "bottom -6%",
    invalidateOnRefresh: true,
    onEnter: play,
    onEnterBack: play,
    onLeave: reset,
    onLeaveBack: reset,
  });

  if (!deferInitialSet) {
    const rect = el.getBoundingClientRect();
    const inView =
      rect.top < window.innerHeight * 0.94 && rect.bottom > -12;
    if (inView) {
      if (document.documentElement.dataset.routeTransition === "covering") {
        pendingRevealListener = () => play();
        window.addEventListener("signal:page-reveal", pendingRevealListener, {
          once: true,
        });
        window.addEventListener(
          "signal:route-transition-done",
          pendingRevealListener,
          { once: true },
        );
      } else {
        play();
      }
    }
  }

  return () => {
    removePendingReveal();
    activeTween?.kill();
    activeTween = null;
    trigger.kill();
    if (ownedProps) {
      gsap.set(el, { clearProps: ownedProps });
    }
  };
}

export function getTransitionChapter(pathname: string): {
  numeral: string;
  label: string;
} {
  if (pathname.startsWith("/concepts/")) {
    return { numeral: "02 / Dossier", label: "Study" };
  }
  if (pathname.startsWith("/concepts")) {
    return { numeral: "02 / Archive", label: "Studies" };
  }
  if (pathname.startsWith("/writing/")) {
    return { numeral: "03 / Essay", label: "Journal" };
  }
  if (pathname.startsWith("/writing")) {
    return { numeral: "03 / Volume 01", label: "Journal" };
  }
  if (pathname.startsWith("/record")) {
    return { numeral: "04 / Profile", label: "Curriculum" };
  }
  if (pathname.startsWith("/contact")) {
    return { numeral: "05 / Desk", label: "Contact" };
  }
  return { numeral: "01 / Issue 01", label: "Cover" };
}

export const HOME_SECTIONS = [
  { id: "section-cover", number: "01", label: "Cover" },
  { id: "section-pov", number: "02", label: "Point of View" },
  { id: "section-studies", number: "03", label: "Studies" },
  { id: "section-journal", number: "04", label: "Journal" },
  { id: "section-contact", number: "05", label: "Invitation" },
] as const;

export type HomeSection = (typeof HOME_SECTIONS)[number];
