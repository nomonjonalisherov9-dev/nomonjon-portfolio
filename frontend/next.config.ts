import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.supabase.co',
      },
    ],
  },
  async rewrites() {
    const rawApi =
      process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
    const backendOrigin = rawApi.replace(/\/api\/?$/, '');
    return [
      {
        source: '/backend/:path*',
        destination: `${backendOrigin}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
