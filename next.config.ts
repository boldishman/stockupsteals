import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Next puts this id in every page's inline bootstrap. A fixed id keeps
  // those bytes stable so the CSP script hashes in vercel.json match CI and Vercel.
  generateBuildId: async () => "stockupsteals",
  images: {
    unoptimized: true,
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
