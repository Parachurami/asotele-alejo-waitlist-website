import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is a single client-side page, so it exports to plain static files
  // (the `out/` folder) that any static host can serve.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
