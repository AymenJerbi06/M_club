import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.MCLUB_BUILD_DIR || ".next",
  poweredByHeader: false,
  images: { unoptimized: true }, // the pictures are already the right size and weight, so the image server stays off
  async headers() {
    // films and pictures are kept a day by the visitor's phone, then checked again: a file replaced under the same name shows up
    return ["film", "photo", "tex"].map((folder) => ({ source: `/${folder}/:file*`, headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }] }));
  },
};

export default nextConfig;
