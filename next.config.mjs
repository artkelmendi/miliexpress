/** @type {import('next').NextConfig} */

// basePath is set in CI for GitHub Pages project sites (e.g. /kronika).
// Locally it stays empty so `next dev` and previews work at the root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
  // Keep builds resilient on CI; we lint locally instead.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
