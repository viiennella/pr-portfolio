import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tevin Windsor / PR Consultancy",
    short_name: "Tevin Windsor",
    description: "Independent public relations strategy and communications.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8F3",
    theme_color: "#C8372D",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
