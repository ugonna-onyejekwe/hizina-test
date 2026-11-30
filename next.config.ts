import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d1xyiu62afh9lb.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "media.hizina.uk",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
