import { site } from "@/lib/site";
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Independent PR Consultant",
  description: site.description,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "[CITY]",
    addressCountry: "LK",
  },
  sameAs: ["[LINKEDIN_URL]", "[APPROVED_PROFESSIONAL_PROFILE_URL]"].filter(
    (value) => value.startsWith("https://"),
  ),
};
export const professionalServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: `${site.name} / Independent PR Consulting`,
  url: site.url,
  description: site.description,
  email: `mailto:${site.email}`,
  areaServed: ["Sri Lanka"],
  serviceType: [
    "Public relations strategy",
    "Media relations",
    "Reputation and issues communications",
    "Thought leadership",
    "Launch communications",
    "Executive visibility",
    "Cultural partnerships",
  ],
};
