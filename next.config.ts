import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  async redirects() {
    return [
      { source: "/concepts", destination: "/work", permanent: true },
      {
        source: "/concepts/:slug",
        destination: "/work/:slug",
        permanent: true,
      },
      { source: "/writing", destination: "/insights", permanent: true },
      {
        source: "/writing/:slug",
        destination: "/insights/:slug",
        permanent: true,
      },
      { source: "/record", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
