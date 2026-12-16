import type { NextConfig } from "next";

// The site lives at /a11y_components on GitHub Pages but at / everywhere else
// (local dev, Playwright, CI). Only the Pages deploy sets PAGES_BASE_PATH.
// next/link and useRouter add this prefix automatically, so links never hard-code it.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true }
};

export default nextConfig;
