import { siteConfig } from "@/data/site";

export const site = {
  name: siteConfig.identity.fullName,
  publication: siteConfig.identity.studioName,
  descriptor: siteConfig.identity.descriptor,
  location: `${siteConfig.location.city}, ${siteConfig.location.country}`,
  email: siteConfig.contact.email,
  url: siteConfig.domain,
  description: siteConfig.description,
} as const;

export const navigation = [
  { number: "01", label: "Home", href: "/", slug: "home" },
  { number: "02", label: "Selected work", href: "/work", slug: "work" },
  { number: "03", label: "Services", href: "/services", slug: "services" },
  { number: "04", label: "Insights", href: "/insights", slug: "insights" },
  { number: "05", label: "About", href: "/about", slug: "about" },
  { number: "06", label: "Contact", href: "/contact", slug: "contact" },
] as const;
