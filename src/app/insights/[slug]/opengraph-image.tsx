import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/content";

export const alt = "Tevin Windsor / insight";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = { params: Promise<{ slug: string }> };

export default async function InsightOpenGraphImage({ params }: Props) {
  const { slug } = await params;
  const article = getPost(slug);
  if (!article || article.status !== "published") notFound();

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 68, background: "#FAF8F3", color: "#1F1F1F", border: "18px solid #C8372D" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, letterSpacing: 4, color: "#C8372D" }}>
          <span>THE JOURNAL</span>
          <span>{article.category.toUpperCase()}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ maxWidth: 1000, fontSize: 72, lineHeight: 1.02, fontFamily: "serif", fontWeight: 500 }}>{article.title}</div>
          <div style={{ maxWidth: 900, fontSize: 23, lineHeight: 1.35, color: "#5B554E" }}>{article.standfirst}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, letterSpacing: 2 }}>
          <span>TEVIN WINDSOR</span>
          <span>PR / REPUTATION / STRATEGIC COMMUNICATIONS</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
