import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/status", destination: "https://status.getculvert.com", permanent: false },
      { source: "/login", destination: "https://app.getculvert.com/login", permanent: false },
      { source: "/signup", destination: "https://app.getculvert.com/signup", permanent: false },
    ];
  },
};

const withMDX = createMDX({ extension: /\.(md|mdx)$/, options: { remarkPlugins: ["remark-gfm"] } });

export default withMDX(nextConfig);
