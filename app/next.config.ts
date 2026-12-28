import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep validation builds separate from a running local development server.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  env: {
    // Matches the behavior of `sanity dev` which sets styled-components to use the fastest way of inserting CSS rules in both dev and production. It's default behavior is to disable it in dev mode.
    SC_DISABLE_SPEEDY: "false",
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io', pathname: '/images/**' },
    ],
  },
};

export default nextConfig;
