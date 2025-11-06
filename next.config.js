/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    allowedDevOrigins: [
      '*.replit.dev',
      '*.replit.app',
      'localhost',
      '127.0.0.1',
    ],
  },
}

module.exports = nextConfig
