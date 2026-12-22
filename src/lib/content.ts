import { concepts } from "@/content/concepts";
import { posts } from "@/content/posts";
import type { Article, Concept } from "@/types/content";
const isProduction = process.env.NODE_ENV === "production";
export function getVisibleConcepts(): Concept[] {
  return concepts.filter(
    (concept) => !isProduction || concept.status !== "illustrative",
  );
}
export function getVisiblePosts(): Article[] {
  return posts.filter((post) => {
    if (post.status === "draft") return false;
    return !isProduction || post.status === "published";
  });
}
export function getConcept(slug: string): Concept | undefined {
  return getVisibleConcepts().find((concept) => concept.slug === slug);
}
export function getPost(slug: string): Article | undefined {
  return getVisiblePosts().find((post) => post.slug === slug);
}
