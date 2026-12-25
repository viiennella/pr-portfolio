import { concepts } from "@/content/concepts";
import { posts } from "@/content/posts";
import { recordEntries } from "@/content/record";
import type { Article, Concept, RecordEntry } from "@/types/content";

export function getVisibleConcepts(): Concept[] {
  return concepts;
}

export function getVisiblePosts(): Article[] {
  const allPosts: Article[] = posts;
  return allPosts.filter((post) => post.status !== "draft");
}

export function getConcept(slug: string): Concept | undefined {
  return getVisibleConcepts().find((concept) => concept.slug === slug);
}

export function getPost(slug: string): Article | undefined {
  return getVisiblePosts().find((post) => post.slug === slug);
}

export function getVisibleRecordEntries(): RecordEntry[] {
  // Show verified and active in-progress work in production; show editable planned placeholders only in dev.
  if (process.env.NODE_ENV === "production") {
    return recordEntries.filter(
      (entry) => entry.status === "verified" || entry.status === "in-progress",
    );
  }
  return recordEntries;
}
