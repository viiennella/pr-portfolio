import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = "Tevin Windsor, independent PR consultant in Sri Lanka";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, background: "#FAF8F3", color: "#1F1F1F", border: "16px solid #C8372D" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, letterSpacing: 4 }}>
          <span>INDEPENDENT PR CONSULTANCY</span>
          <span>COLOMBO / SRI LANKA</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 84, lineHeight: 1, fontFamily: "serif" }}>{siteConfig.identity.fullName}</div>
          <div style={{ fontSize: 38, lineHeight: 1.2, color: "#C8372D", fontFamily: "serif" }}>Make the story matter.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20 }}>
          <span>PUBLIC RELATIONS / STRATEGY / REPUTATION</span>
          <span>STRATEGIC COMMUNICATIONS</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
