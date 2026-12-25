import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The sample memories are SVG files, which next/image does not optimize.
  images: { unoptimized: true },
};

export default nextConfig;
