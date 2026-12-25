/**
 * Public identity and contact configuration.
 *
 * Replace null values only with details that are approved for publication.
 * The current name, studio label, location and email are retained from the
 * existing repository. The production domain is supplied through env.
 */
export const siteConfig = {
  identity: {
    fullName: "Tevin Windsor",
    studioName: "The Signal Edition",
    descriptor: "Independent PR consultant",
  },
  profile: {
    shortBio: null as string | null,
    biography: null as string | null,
    professionalTimeline: [] as Array<{ period: string; organisation: string; role: string; description: string }>,
    pressKitUrl: null as string | null,
  },
  media: {
    profilePortrait: null as string | null,
  },
  domain: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  location: {
    city: "Colombo",
    country: "Sri Lanka",
    countryCode: "LK",
    serviceCoverage: [
      "Colombo",
      "Kandy",
      "Galle",
      "Sri Lanka",
      "Remote and regional engagements",
    ],
  },
  contact: {
    // Retained from the current public site. Confirm before launch.
    email: "Viiennella@gmail.com",
    phone: null as string | null,
    whatsapp: null as string | null,
    availabilityNote: null as string | null,
  },
  socialProfiles: {
    linkedin: null as string | null,
    instagram: null as string | null,
    x: null as string | null,
    threads: null as string | null,
    googleBusinessProfile: null as string | null,
  },
  description:
    "Independent public relations consultancy and strategic communications in Sri Lanka. Strategy, media relations, reputation, launches and social media management.",
  searchVerification: {
    google: process.env.GOOGLE_SITE_VERIFICATION ?? null,
    bing: process.env.BING_SITE_VERIFICATION ?? null,
  },
  services: [
    {
      slug: "pr-consultancy-sri-lanka",
      title: "PR Consultancy",
      shortTitle: "PR consultancy",
      description:
        "Strategic public relations counsel, positioning and communications planning grounded in the organisation's real objectives and evidence.",
      searchIntent: "PR consultant Sri Lanka",
    },
    {
      slug: "media-relations-and-launches",
      title: "Media Relations & Launches",
      shortTitle: "Media relations",
      description:
        "Editorially relevant story development, media preparation and launch communications built around useful information and credible access.",
      searchIntent: "media relations Sri Lanka",
    },
    {
      slug: "crisis-communications-sri-lanka",
      title: "Crisis Communications",
      shortTitle: "Crisis communications",
      description:
        "Issues preparedness, response planning and clear communication when facts, decisions and public expectations are moving quickly.",
      searchIntent: "crisis communications Sri Lanka",
    },
    {
      slug: "social-media-management-sri-lanka",
      title: "Social Media Management",
      shortTitle: "Social media",
      description:
        "Editorial planning, channel strategy and consistent social communication connected to a coherent brand narrative.",
      searchIntent: "social media management Sri Lanka",
    },
    {
      slug: "brand-narrative-and-thought-leadership",
      title: "Brand Narrative & Thought Leadership",
      shortTitle: "Narrative and thought leadership",
      description:
        "A clear point of view, substantiated messaging and useful ideas that help organisations and leaders contribute to public conversation.",
      searchIntent: "brand storytelling Sri Lanka",
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
export type ServiceConfig = (typeof siteConfig.services)[number];

export function getCanonicalSiteUrl(): URL {
  return new URL(siteConfig.domain);
}
