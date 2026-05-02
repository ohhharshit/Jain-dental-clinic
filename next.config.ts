import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "placehold.co" },
    ],
    // Allow filenames with special chars (spaces, parens, hashes)
    dangerouslyAllowSVG: true,
    unoptimized: true,
  },
};

export default nextConfig;
