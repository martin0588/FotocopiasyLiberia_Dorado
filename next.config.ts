import type { NextConfig } from "next";

// `npm run build:demo` genera un sitio estático para GitHub Pages
const demoPath = process.env.DEMO_BASE_PATH;

const nextConfig: NextConfig = demoPath
  ? { output: "export", basePath: demoPath, trailingSlash: true }
  : {};

export default nextConfig;
