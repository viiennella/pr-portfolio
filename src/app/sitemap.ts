import type { MetadataRoute } from "next";
import { getVisibleConcepts, getVisiblePosts } from "@/lib/content";
import { site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/concepts", "/writing", "/record", "/contact"];
  const concepts = getVisibleConcepts().map((item) => `/concepts/${item.slug}`);
  const posts = getVisiblePosts();
  const entries = [
    ...staticRoutes.map((path) => ({
      path,
      lastModified: undefined as Date | undefined,
    })),
    ...concepts.map((path) => ({
      path,
      lastModified: undefined as Date | undefined,
    })),
    ...posts.map((post) => ({
      path: `/writing/${post.slug}`,
      lastModified: new Date(post.updatedAt ?? post.publishedAt),
    })),
  ];
  return entries.map(({ path, lastModified }) => ({
    url: new URL(path, site.url).toString(),
    ...(lastModified ? { lastModified } : {}),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/contact" ? 0.8 : 0.7,
  }));
}
