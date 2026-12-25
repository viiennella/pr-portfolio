import { siteConfig } from "@/data/site";

export const services = siteConfig.services;

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
