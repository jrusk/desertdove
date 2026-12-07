/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Next 15's built-in lint step uses legacy ESLint options that ESLint 10
    // rejects. Linting runs separately via `npm run lint` (ESLint CLI).
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
