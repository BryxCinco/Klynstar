import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { qualities: [75, 90] },
  // One-page site: old section URLs jump to their anchor on the home page.
  async redirects() {
    return [
      { source: "/products", destination: "/#products", permanent: false },
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/faq", destination: "/#faq", permanent: false },
      { source: "/quote", destination: "/#quote", permanent: false },
      { source: "/products/:id", destination: "/#products", permanent: false },
      { source: "/brand", destination: "/", permanent: false },
    ];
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
