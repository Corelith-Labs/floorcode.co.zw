import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // The mat builder posts a JPEG of the design alongside the quote request.
      bodySizeLimit: "6mb",
    },
  },
};

export default nextConfig;
