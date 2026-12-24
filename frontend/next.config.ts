import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["three", "@react-three/drei"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
