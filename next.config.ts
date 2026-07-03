import type { NextConfig } from "next";

// GITHUB_PAGES=1 switches to a static export served from /clinic-landing
// (GitHub Pages has no image optimizer, hence unoptimized).
const isPages = process.env.GITHUB_PAGES === "1";

const nextConfig: NextConfig = {
  ...(isPages && {
    output: "export" as const,
    basePath: "/clinic-landing",
  }),
  images: {
    unoptimized: isPages,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "randomuser.me",
        pathname: "/api/portraits/**",
      },
    ],
  },
};

export default nextConfig;
