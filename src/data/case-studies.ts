import { concepts } from "@/content/concepts";
import type { Concept } from "@/types/content";

/**
 * Case-study publishing model.
 *
 * The six existing entries are illustrative strategy exercises, not client
 * engagements. Do not change their status to "verified" without evidence and
 * permission to publish. Headline rewrites, roles, channels, metrics, press
 * clippings and off-the-record notes intentionally remain empty until supplied.
 */
export type CaseStudy = Omit<Concept, "coverImage"> & {
  coverImage: string | null;
  clientName: string | null;
  originalHeadline: string | null;
  rewrittenHeadline: string | null;
  role: string | null;
  channels: string[];
  verifiedOutcome: string | null;
  verifiedMetrics: Array<{
    label: string;
    value: string;
    source: string;
    period: string;
  }>;
  pressClippings: Array<{
    publication: string;
    title: string;
    url: string;
    publishedAt: string;
  }>;
  marginNotes: Array<{
    anchor: string;
    note: string;
    approval: "client-cleared";
  }>;
  mediaClearance: "pending-confirmation" | "approved";
};

const trackedCoverAssets = new Set([
  "/images/concepts/coast-cover.webp",
  "/images/concepts/culture-cover.webp",
  "/images/concepts/founder-cover.webp",
]);

export const caseStudies: CaseStudy[] = concepts.map((concept) => ({
  ...concept,
  // No client identity is attached to an illustrative exercise.
  clientName: null,
  originalHeadline: null,
  rewrittenHeadline: null,
  role: null,
  channels: [],
  verifiedOutcome: null,
  verifiedMetrics: [],
  pressClippings: [],
  marginNotes: [],
  // Missing files are deliberately not rendered as broken image URLs.
  coverImage: trackedCoverAssets.has(concept.coverImage)
    ? concept.coverImage
    : null,
  mediaClearance: "pending-confirmation",
}));

export const caseStudyMediaStillNeeded = [
  {
    slug: "the-launch-after-the-launch",
    path: "/images/concepts/launch-cover.webp",
    reason: "Missing launch-study cover image.",
  },
  {
    slug: "the-answer-before-the-question",
    path: "/images/concepts/reputation-cover.webp",
    reason: "Missing reputation-study cover image.",
  },
  {
    slug: "craft-in-a-new-language",
    path: "/images/concepts/craft-cover.webp",
    reason: "Missing craft-study cover image.",
  },
] as const;

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getVisibleCaseStudies(): CaseStudy[] {
  // Illustrative work is allowed because every entry is clearly labelled.
  return caseStudies;
}
