import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@projects/ui"],
  output: "standalone",
};

export default nextConfig;