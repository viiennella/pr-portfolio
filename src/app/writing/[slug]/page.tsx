import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/writing/ArticlePage";
import { getPost, getVisiblePosts } from "@/lib/content";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
type PageProps = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return getVisiblePosts().map((post) => ({ slug: post.slug }));
}
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getPost(slug);
  if (!article) return { title: "Essay not found" };
  return {
    title: article.title,
    description: article.standfirst,
    alternates: { canonical: `/writing/${article.slug}` },
    openGraph: {
      type: "article",
      title: `${article.title} / [YOUR NAME]`,
      description: article.standfirst,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author ?? "[YOUR NAME]"],
      images: [{ url: article.coverImage, alt: article.coverAlt }],
    },
  };
}
export default async function WritingArticleRoute({ params }: PageProps) {
  const { slug } = await params;
  const visiblePosts = getVisiblePosts().sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  const article = getPost(slug);
  if (!article) notFound();
  const index = visiblePosts.findIndex((post) => post.slug === slug);
  const nextArticle =
    visiblePosts.length > 1
      ? visiblePosts[(index + 1) % visiblePosts.length]
      : undefined;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.standfirst,
    image: [`${site.url}${article.coverImage}`],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: { "@type": "Person", name: site.name, url: site.url },
    publisher: { "@type": "Person", name: site.name },
    mainEntityOfPage: `${site.url}/writing/${article.slug}`,
  };
  return (
    <>
      <JsonLd data={structuredData} />
      <ArticlePage article={article} nextArticle={nextArticle} />
    </>
  );
}
