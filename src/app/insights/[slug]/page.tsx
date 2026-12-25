import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, getVisiblePosts } from "@/lib/content";
import { ArticleBody } from "@/components/writing/ArticleBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getVisiblePosts().filter((post) => post.status === "published").map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getPost(slug);
  if (!article || article.status !== "published") return { title: "Insight not found" };
  return {
    title: article.title,
    description: article.standfirst,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: { type: "article", title: article.title, description: article.standfirst },
  };
}

export default async function InsightDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = getPost(slug);
  if (!article || article.status !== "published") notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.standfirst,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: { "@type": "Person", name: siteConfig.identity.fullName },
    publisher: { "@type": "Person", name: siteConfig.identity.fullName },
  };
  return (
    <main id="main-content" className="insight-article section-wrap">
      <JsonLd data={schema} />
      <header className="insight-article__header">
        <p className="eyebrow">{article.category} / {article.readingMinutes} MIN READ</p>
        <h1>{article.title}</h1>
        <p className="insight-article__standfirst">{article.standfirst}</p>
        <p className="folio">BY {article.author ?? siteConfig.identity.fullName} · {article.publishedAt}</p>
      </header>
      <div className="insight-article__body"><ArticleBody blocks={article.content ?? []} /></div>
    </main>
  );
}
