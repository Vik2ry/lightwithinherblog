/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: ["cdn.sanity.io", "via.placeholder.com", "blob.v0.dev", "placeholder.svg"], // Add any other image domains here
    unoptimized: true,
  },
}

module.exports = nextConfig
