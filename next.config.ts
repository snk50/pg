import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  reactStrictMode: false,
  devIndicators: {
    appIsRunning: false, // ⛔ hides the N button
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "4.bp.blogspot.com" },
      { protocol: "https", hostname: "wakeuphostels.in" },
    ],
  },
};

export default nextConfig;
