import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/content";
import { posts } from "@/content/posts";
import { ArticleBody } from "@/components/writing/ArticleBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  // Cache Components requires at least one build-time parameter. Use an
  // existing article record as a validation seed; getPost() still returns
  // only published articles in production, so sample drafts resolve to 404.
  return posts
    .filter((post) => Boolean(post.content?.length))
    .map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getPost(slug);
  if (!article || article.status !== "published") return { title: "Insight not found" };
  return {
    title: article.title,
    description: article.standfirst,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: { type: "article", locale: "en_LK", siteName: "Tevin Windsor", title: article.title, description: article.standfirst, images: [{ url: `/insights/${article.slug}/opengraph-image`, width: 1200, height: 630, alt: article.title }] },
  };
}

export default async function InsightDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = getPost(slug);
  if (!article || article.status !== "published") notFound();
  const canonicalUrl = new URL(`/insights/${article.slug}`, siteConfig.domain).toString();
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.standfirst,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt ?? article.publishedAt,
      author: { "@type": "Person", name: siteConfig.identity.fullName },
      publisher: { "@type": "Person", name: siteConfig.identity.fullName },
      mainEntityOfPage: canonicalUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: new URL("/", siteConfig.domain).toString() },
        { "@type": "ListItem", position: 2, name: "Insights", item: new URL("/insights", siteConfig.domain).toString() },
        { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
      ],
    },
  ];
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
