import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/growth-profile",
  assetPrefix: "/growth-profile/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
