import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 's3-ap-northeast-2.amazonaws.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/',
        destination: '/blogs',
        permanent: false,
      },
    ];
  },
  // async rewrites() {
  //   const target =
  //     process.env.API_PROXY_TARGET ??
  //     'https://allra-front-assignment.vercel.app';
  //   return [
  //     {
  //       source: '/api/:path*',
  //       destination: `${target}/api/:path*`,
  //     },
  //   ];
  // },
};

export default nextConfig;
