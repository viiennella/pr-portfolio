import { site } from "@/lib/site";

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Emerging PR & Strategic Communications Practitioner",
  description: site.description,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressCountry: "LK",
  },
  sameAs: [site.linkedinUrl].filter((value) => value.startsWith("https://")),
};

export const portfolioWebsiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${site.name} — ${site.descriptor}`,
  url: site.url,
  description: site.description,
  author: {
    "@type": "Person",
    name: site.name,
  },
  inLanguage: "en",
};
