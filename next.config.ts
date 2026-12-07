import type { NextConfig } from "next";

// Static export: `next build` writes the whole site to `out/` as plain files, for any static host.
// With no server, the enquiry form runs in demo mode (src/lib/submitLead.ts) and sends nothing.
const nextConfig: NextConfig = {
  output: "export",
  // /thank-you is written as out/thank-you/index.html, which every static host serves without extra rules.
  trailingSlash: true,
  // There is no image server: images are served as they are (the photos in public/ are already web-sized).
  images: { unoptimized: true },
  // cacheComponents and partialPrefetching are off: they need a server, and a static export refuses them.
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
