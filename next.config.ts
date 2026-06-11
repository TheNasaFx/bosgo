import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 100% static generation — no server runtime, deployable as plain files.
  output: "export",
  images: { unoptimized: true },
  // Each route becomes /route/index.html so it works on any static host.
  trailingSlash: true,
};

export default nextConfig;
