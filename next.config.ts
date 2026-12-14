import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  typedRoutes: true,
  images: {
    // Poster stills pulled from a pasted YouTube/Vimeo link.
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "https", hostname: "i.vimeocdn.com" },
    ],
  },
  async redirects() {
    // The old ML portfolio routes stay in the repo but are no longer reachable.
    return [
      { source: "/projects", destination: "/#work", permanent: false },
      { source: "/work/:slug*", destination: "/#work", permanent: false },
      { source: "/experience/:slug*", destination: "/#work", permanent: false },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
