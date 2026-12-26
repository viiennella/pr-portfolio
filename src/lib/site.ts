const DEFAULT_PUBLIC_SITE_URL = "https://tevinwindsor-pr-portfolio.vercel.app";
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "";
const isLocalOrigin =
  /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(rawSiteUrl);
const normalizedSiteUrl = (
  !rawSiteUrl || isLocalOrigin ? DEFAULT_PUBLIC_SITE_URL : rawSiteUrl
).replace(/\/+$/, "");

export const site = {
  name: "Tevin Windsor",
  monogram: "TW",
  year: "2026",
  firstName: "TEVIN",
  lastName: "WINDSOR",
  descriptor: "PR & Strategic Communications",
  location: "Colombo, Sri Lanka",
  city: "Colombo",
  country: "Sri Lanka",
  email: "tevinwijeratneofficial@gmail.com",
  legalCvName: "Tevin Wijeratne",
  availability: "Open to internships, entry-level roles & select collaborations",
  linkedinUrl: "https://www.linkedin.com/in/tevinwijeratne/",
  url: normalizedSiteUrl,
  description:
    "Tevin Windsor (Tevin Wijeratne) — public relations and strategic communications portfolio in Colombo, Sri Lanka. Reputation, media, and cultural press.",
} as const;

export const focusPillars = [
  {
    number: "01",
    accent: "sky" as const,
    title: "Reputation, Public Opinion & Preparedness",
    summary:
      "How trust is built before scrutiny arrives, and how judgement shapes what organisations say under pressure.",
  },
  {
    number: "02",
    accent: "emerald" as const,
    title: "Positioning, Media Relations & Strategic Narratives",
    summary:
      "Finding the honest editorial angle that helps an idea earn attention instead of simply announcing itself.",
  },
  {
    number: "03",
    accent: "pale" as const,
    title: "Fashion, Couture & Cultural Press",
    summary:
      "Reading craft, authorship, and cultural context closely — treating culture as a relationship, never a prop.",
  },
] as const;

export const navigation = [
  { number: "01", label: "Cover", href: "/", slug: "home" },
  { number: "02", label: "Studies", href: "/concepts", slug: "concepts" },
  { number: "03", label: "Journal", href: "/writing", slug: "writing" },
  { number: "04", label: "Curriculum", href: "/record", slug: "record" },
  { number: "05", label: "Contact", href: "/contact", slug: "contact" },
] as const;