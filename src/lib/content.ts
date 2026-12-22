import { concepts } from "@/content/concepts";
import { posts } from "@/content/posts";
import type { Article, Concept } from "@/types/content";

import { recordEntries } from "@/content/record";
import type { RecordEntry } from "@/types/content";

const isProduction = process.env.NODE_ENV === "production";
export function getVisibleConcepts(): Concept[] {
  return concepts;
}

export function getVisiblePosts(): Article[] {
  const allPosts: Article[] = posts;
  return allPosts.filter(
    (post) => post.status !== "draft" && Boolean(post.content?.length),
  );
}
export function getConcept(slug: string): Concept | undefined {
  return getVisibleConcepts().find((concept) => concept.slug === slug);
}
export function getPost(slug: string): Article | undefined {
  return getVisiblePosts().find((post) => post.slug === slug);
}

export function getVisibleRecordEntries(): RecordEntry[] {
  const allEntries: RecordEntry[] = recordEntries;
  if (!isProduction) return allEntries;
  return allEntries.filter((entry) => entry.status === "verified");
}
