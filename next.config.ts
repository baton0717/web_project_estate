import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [],
  },
  // Allow preview via Cloudflare quick tunnels during development.
  // Next.js 16 blocks cross-origin dev resources by default.
  allowedDevOrigins: [
    "*.trycloudflare.com",
    "ratios-window-model-celebrity.trycloudflare.com",
  ],
};

export default nextConfig;
