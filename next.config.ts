import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The whole site is one self-contained page: public/record-wall.html
  rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/record-wall.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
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
};

export default nextConfig;
