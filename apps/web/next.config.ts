import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "standalone",
  async rewrites() {
    const target = (
      process.env.INTERNAL_API_URL ??
      (process.env.NODE_ENV !== "production"
        ? (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1")
        : "")
    ).replace(/\/$/, "");
    if (!target) return [];
    return [
      {
        source: "/api/v1/:path*",
        destination: `${target}/:path*`,
      },
    ];
  },
};

export default nextConfig;
