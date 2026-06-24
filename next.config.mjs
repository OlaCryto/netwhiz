/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export a fully static site to ./out — ideal for Cloudflare Pages.
  output: "export",
  // No Next image server in a static export; we use plain <img> tags anyway.
  images: { unoptimized: true },
};

export default nextConfig;
