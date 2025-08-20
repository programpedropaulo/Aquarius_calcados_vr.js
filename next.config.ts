import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: { domains: ["localhost","meusite.com","cdn.meusite.com"] },
  experimental: { serverActions: {} },
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      "react-router-dom": path.resolve(process.cwd(), "app/shims/react-router-dom.js"),
    };
    return config;
  },
};

export default nextConfig;
