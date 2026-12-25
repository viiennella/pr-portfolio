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
  plate: 1.08,
  rule: 0.86,
  fade: 0.76,
  curtainIn: 0.62,
  curtainOut: 0.72,
  /** Cinematic Aperture Turn (~1.44s total deliberate editorial rhythm) */
  transitionCover: 0.62,
  transitionReveal: 0.68,
  stagger: 0.06,
} as const;

/**
 * Dual-boundary ScrollTrigger hysteresis shared across all pages.
 * - Plays cleanly when an element enters the viewport from either direction.
 * - Resets only after leaving well outside the viewport so content never flickers.
 * - Separates clip/opacity reveal ownership cleanly from CSS image hover transforms.
 */
export const SCROLL_HYSTERESIS = {
  playStart: "top 92%",
  playEnd: "bottom 4%",
  resetStart: "top 104%",
  resetEnd: "bottom -8%",
} as const;

export type ReplayConfig = {
  fromVars: gsap.TweenVars;
  toVars: gsap.TweenVars;
  /** Skip setting initial hidden state when hero entry timeline owns first play */
  deferInitialSet?: boolean;
};

export function createReplayTrigger(
  el: HTMLElement,
  { fromVars, toVars, deferInitialSet = false }: ReplayConfig,
) {
  if (!deferInitialSet) {
    gsap.set(el, fromVars);
  }

  let hasLeft = false;
  let activeTween: gsap.core.Tween | null = null;

  const play = () => {
    hasLeft = false;
    activeTween?.kill();
    activeTween = gsap.fromTo(el, fromVars, {
      ...toVars,
      overwrite: "auto",
      onComplete: () => {
        activeTween = null;
      },
    });
  };

  const reset = () => {
    hasLeft = true;
    activeTween?.kill();
    activeTween = null;
    gsap.set(el, fromVars);
  };

  const playTrigger = ScrollTrigger.create({
    trigger: el,
    start: SCROLL_HYSTERESIS.playStart,
    end: SCROLL_HYSTERESIS.playEnd,
    invalidateOnRefresh: true,
    onEnter: () => {
      if (!deferInitialSet || hasLeft) {
        if (hasLeft || !activeTween) play();
      }
    },
    onEnterBack: () => {
      if (!deferInitialSet || hasLeft) {
        if (hasLeft || !activeTween) play();
      }
    },
  });

  const resetTrigger = ScrollTrigger.create({
    trigger: el,
    start: SCROLL_HYSTERESIS.resetStart,
    end: SCROLL_HYSTERESIS.resetEnd,
    invalidateOnRefresh: true,
    onLeave: reset,
    onLeaveBack: reset,
  });

  if (!deferInitialSet) {
    const rect = el.getBoundingClientRect();
    const inView =
      rect.top < window.innerHeight * 0.92 &&
      rect.bottom > window.innerHeight * 0.04;
    if (inView) {
      play();
    }
  }

  return () => {
    activeTween?.kill();
    playTrigger.kill();
    resetTrigger.kill();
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
