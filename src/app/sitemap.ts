import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { caseStudies } from "@/data/case-studies";
import { services } from "@/data/services";
import { getVisiblePosts } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/work",
    "/services",
    "/about",
    "/insights",
    "/contact",
  ];
  const workPaths = caseStudies.map((study) => `/work/${study.slug}`);
  const servicePaths = services.map((service) => `/services/${service.slug}`);
  const insightPaths = getVisiblePosts()
    .filter((post) => post.status === "published")
    .map((post) => `/insights/${post.slug}`);

  return [...staticPaths, ...workPaths, ...servicePaths, ...insightPaths].map((path) => ({
    url: new URL(path, siteConfig.domain).toString(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/contact" ? 0.8 : 0.7,
  }));
}
