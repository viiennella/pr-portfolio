import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConceptDetail } from "@/components/concepts/ConceptDetail";
import { getConcept, getVisibleConcepts } from "@/lib/content";
import { site } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getVisibleConcepts().map((concept) => ({ slug: concept.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const concept = getConcept(slug);
  if (!concept) return { title: "Study not found" };
  const imageList = concept.coverImage
    ? [{ url: concept.coverImage, alt: concept.coverAlt }]
    : [{ url: "/opengraph-image", width: 1200, height: 630, alt: concept.title }];
  return {
    title: concept.title,
    description: concept.deck,
    alternates: { canonical: `/concepts/${concept.slug}` },
    openGraph: {
      type: "article",
      locale: "en_LK",
      url: `${site.url}/concepts/${concept.slug}`,
      siteName: site.name,
      title: `${concept.title} — ${site.name}`,
      description: concept.deck,
      images: imageList,
    },
    twitter: {
      card: "summary_large_image",
      title: `${concept.title} — ${site.name}`,
      description: concept.deck,
      images: [concept.coverImage ?? "/twitter-image"],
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
