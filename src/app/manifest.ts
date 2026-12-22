import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "The Signal Edition / [YOUR NAME]",
    short_name: "The Signal Edition",
    description: "Independent public relations strategy and communications.",
    start_url: "/",
    display: "standalone",
    background_color: "#F3EDE3",
    theme_color: "#E34C2D",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
