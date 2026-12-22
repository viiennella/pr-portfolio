import { ImageResponse } from "next/og";
export const alt = "The Signal Edition / Independent PR consultant";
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
        background: "#F3EDE3",
        color: "#171311",
        border: "18px solid #E34C2D",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 18,
          letterSpacing: 5,
        }}
      >
        <span>THE SIGNAL EDITION</span>
        <span>INDEPENDENT PR CONSULTANT</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ fontSize: 76, lineHeight: 1, fontFamily: "serif" }}>
          Attention moves.
        </div>
        <div
          style={{
            fontSize: 76,
            lineHeight: 1,
            fontFamily: "serif",
            color: "#B8321B",
          }}
        >
          Reputation stays.
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 20,
        }}
      >
        <span>[YOUR NAME]</span>
        <span>[YOUR-DOMAIN]</span>
      </div>
    </div>,
    { ...size },
  );
}
