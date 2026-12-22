import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/writing/ArticlePage";
import { getPost, getVisiblePosts } from "@/lib/content";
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
  return <ArticlePage article={article} nextArticle={nextArticle} />;
}
