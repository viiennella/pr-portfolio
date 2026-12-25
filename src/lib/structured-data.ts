import { siteConfig } from "@/data/site";

const profileImage = siteConfig.media.profilePortrait
  ? new URL(siteConfig.media.profilePortrait, siteConfig.domain).toString()
  : null;

const sameAs = Object.values(siteConfig.socialProfiles).filter(
  (value): value is string => typeof value === "string" && value.startsWith("https://"),
);

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.identity.fullName,
  jobTitle: "Independent PR Consultant",
  description: siteConfig.description,
  url: siteConfig.domain,
  email: `mailto:${siteConfig.contact.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.location.city,
    addressCountry: siteConfig.location.countryCode,
  },
  sameAs,
  ...(profileImage ? { image: profileImage } : {}),
  knowsAbout: [
    "Public relations",
    "Strategic communications",
    "Media relations",
    "Crisis communications",
    "Social media management",
    "Brand narrative",
    "Thought leadership",
  ],
};

export const professionalServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: `${siteConfig.identity.fullName} / PR Consultancy`,
  description: siteConfig.description,
  url: siteConfig.domain,
  email: `mailto:${siteConfig.contact.email}`,
  areaServed: { "@type": "Country", name: "Sri Lanka" },
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.location.city,
    addressCountry: siteConfig.location.countryCode,
  },
  serviceType: siteConfig.services.map((service) => service.title),
  ...(profileImage ? { image: profileImage } : {}),
  sameAs,
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.identity.fullName,
  url: siteConfig.domain,
  inLanguage: "en-LK",
};
