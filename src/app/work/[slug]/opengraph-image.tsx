import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getCaseStudy } from "@/data/case-studies";

export const alt = "Tevin Windsor / case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = { params: Promise<{ slug: string }> };

export default async function WorkOpenGraphImage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 68, background: "#F4EFE6", color: "#2A221E", border: "18px solid #7B2D33" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, letterSpacing: 4, color: "#7B2D33" }}>
          <span>OFF THE RECORD</span>
          <span>CASE FILE / {study.number}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ maxWidth: 1000, fontSize: 72, lineHeight: 1.02, fontFamily: "serif", fontWeight: 500 }}>{study.title}</div>
          <div style={{ fontSize: 23, lineHeight: 1.35, color: "#62574E" }}>{study.sector} / {study.status === "verified" ? "Verified work" : "Illustrative strategy exercise"}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, letterSpacing: 2 }}>
          <span>TEVIN WINDSOR</span>
          <span>PUBLIC RELATIONS / STRATEGY</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
