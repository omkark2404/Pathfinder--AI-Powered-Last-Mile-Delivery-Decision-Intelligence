/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  eslint: {
    // Lint was never runnable before (no eslint config/deps), so the
    // codebase has un-triaged lint findings. Keep production builds
    // behaving as before; run `npm run lint` explicitly instead.
    ignoreDuringBuilds: true,
  },
}

module.exports = nextConfig
