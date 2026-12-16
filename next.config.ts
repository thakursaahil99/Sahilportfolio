import type { NextConfig } from "next";
import { OLD_HOSTS, SITE_URL } from "./src/lib/site";
import widths from "./src/lib/image-widths.json";

const nextConfig: NextConfig = {
  // photos are resized at build time (scripts/optimize-images.mjs), not by Vercel's metered optimizer
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    imageSizes: widths.filter((w) => w < 640),
    deviceSizes: widths.filter((w) => w >= 640),
  },
  async headers() {
    return [
      {
        source: "/optimized/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
  // one address for search engines: the old production hosts move permanently to SITE_URL
  async redirects() {
    return OLD_HOSTS.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: `${SITE_URL}/:path*`,
      permanent: true,
    }));
  },
};

export default nextConfig;
