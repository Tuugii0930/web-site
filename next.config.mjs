// Static export so the site can be hosted on GitHub Pages.
// For a project page (https://USER.github.io/REPO/) set NEXT_PUBLIC_BASE_PATH=/REPO
// (the GitHub Actions workflow does this automatically).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["three"],
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
};

export default nextConfig;
