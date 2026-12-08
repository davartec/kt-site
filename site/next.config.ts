import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves `out/` at the domain root. There is no Next.js server
  // at request time, so Cache Components and Partial Prefetching stay off:
  // https://nextjs.org/docs/app/guides/static-exports#with-cache-components
  output: "export",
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
