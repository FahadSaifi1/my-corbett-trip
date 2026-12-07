import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/packages",
        destination: "/safari-zones",
        permanent: true,
      },
      {
        source: "/packages/:slug",
        destination: "/safari-zones",
        permanent: true,
      },
      {
        source: "/stays",
        destination: "/dhikala-night-stay",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
