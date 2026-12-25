import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.descriptor}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px",
        background: "#F4F0E9",
        color: "#171717",
        border: "14px solid #176B50",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 18,
          letterSpacing: 4,
          textTransform: "uppercase",
          color: "#5D564D",
        }}
      >
        <span>{site.name}</span>
        <span>{site.location}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ fontSize: 78, lineHeight: 0.96, fontFamily: "serif" }}>
          Public relations,
        </div>
        <div
          style={{
            fontSize: 78,
            lineHeight: 0.96,
            fontFamily: "serif",
            fontStyle: "italic",
            color: "#176B50",
          }}
        >
          read closely.
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 18,
          letterSpacing: 2,
          color: "#5D564D",
        }}
      >
        <span>{site.descriptor}</span>
        <span>ISSUE 01 / {site.year}</span>
      </div>
    </div>,
    { ...size },
  );
}
