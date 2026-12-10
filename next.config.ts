import type { NextConfig } from 'next';

const ONE_MONTH = 'public, max-age=2592000, stale-while-revalidate=86400';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  // Images and the hero animation layers are static files with stable names: let browsers and CDNs keep them for a month.
  async headers() {
    return [
      { source: '/img/:path*', headers: [{ key: 'Cache-Control', value: ONE_MONTH }] },
      { source: '/plans/:path*', headers: [{ key: 'Cache-Control', value: ONE_MONTH }] },
      { source: '/og-image.jpg', headers: [{ key: 'Cache-Control', value: ONE_MONTH }] }
    ];
  }
};

export default nextConfig;
