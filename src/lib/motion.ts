export const EASE_CURTAIN = "cubic-bezier(0.76, 0, 0.24, 1)";
export const EASE_EDITORIAL = "cubic-bezier(0.16, 1, 0.3, 1)";
export const EASE_FINE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const GSAP_EASE = {
  curtain: "power4.inOut",
  editorial: "expo.out",
  editorialInOut: "expo.inOut",
  fine: "power3.out",
} as const;

export const DURATION = {
  micro: 0.28,
  reveal: 1.05,
  plate: 1.18,
  rule: 0.88,
  curtainIn: 0.62,
  curtainOut: 0.72,
  stagger: 0.065,
} as const;

export const HOME_SECTIONS = [
  { id: "section-cover", number: "01", label: "Cover" },
  { id: "section-pov", number: "02", label: "Point of View" },
  { id: "section-studies", number: "03", label: "Studies" },
  { id: "section-journal", number: "04", label: "Journal" },
  { id: "section-contact", number: "05", label: "Invitation" },
] as const;

export type HomeSection = (typeof HOME_SECTIONS)[number];
