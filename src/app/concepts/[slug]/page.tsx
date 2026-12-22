import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConceptDetail } from "@/components/concepts/ConceptDetail";
import { getConcept, getVisibleConcepts } from "@/lib/content";
type PageProps = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return getVisibleConcepts().map((concept) => ({ slug: concept.slug }));
}
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const concept = getConcept(slug);
  if (!concept) return { title: "Dossier not found" };
  return {
    title: concept.title,
    description: concept.deck,
    alternates: { canonical: `/concepts/${concept.slug}` },
    openGraph: {
      type: "article",
      title: `${concept.title} / [YOUR NAME]`,
      description: concept.deck,
      images: [{ url: concept.coverImage, alt: concept.coverAlt }],
    },
  };
}
export default async function ConceptPage({ params }: PageProps) {
  const { slug } = await params;
  const visibleConcepts = getVisibleConcepts();
  const concept = getConcept(slug);
  if (!concept) notFound();
  const index = visibleConcepts.findIndex((item) => item.slug === slug);
  const nextConcept = visibleConcepts[(index + 1) % visibleConcepts.length];
  return <ConceptDetail concept={concept} nextConcept={nextConcept} />;
}
