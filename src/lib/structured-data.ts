import { site } from "@/lib/site";

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: [site.legalCvName],
  url: site.url,
  image: new URL("/images/hero/portrait.avif", site.url).toString(),
  jobTitle: "Emerging PR & Strategic Communications Practitioner",
  description: site.description,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressCountry: "LK",
  },
  homeLocation: {
    "@type": "Place",
    name: site.location,
  },
  knowsAbout: [
    "Public Relations",
    "Strategic Communications",
    "Reputation Management",
    "Media Relations",
    "Cultural Communications",
  ],
  sameAs: [site.linkedinUrl].filter((value) => value.startsWith("https://")),
};

export const portfolioWebsiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${site.name} — Public Relations Portfolio, ${site.country}`,
  alternateName: `${site.legalCvName} PR Portfolio`,
  url: site.url,
  description: site.description,
  author: {
    "@type": "Person",
    name: site.name,
    alternateName: site.legalCvName,
    url: site.url,
  },
  inLanguage: "en",
};
