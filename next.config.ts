import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';
import { PUBLIC_PATHS } from './src/lib/public-paths';

const withNextIntl = createNextIntlPlugin();
const localizedPages: string = PUBLIC_PATHS.filter((path) => path !== '/').map((path) => path.slice(1)).join('|');

const nextConfig: NextConfig = {
  allowedDevOrigins: ['127.0.0.1', '192.168.8.23', '0.0.0.0'],
  compress: true,
  // @chocorot/lcdesign is source-only (TS + CSS): Next compiles it.
  transpilePackages: ['@chocorot/lcdesign'],
  async rewrites() {
    return {
      beforeFiles: [
        {
          // An unknown dynamic segment otherwise bypasses the localized 404 with dynamicParams disabled.
          source: `/:locale(en|zh|ja)/:rest((?!(?:${localizedPages}|_not-found)$).+)`,
          destination: '/:locale/_not-found',
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, must-revalidate',
          },
        ],
      },
      ...PUBLIC_PATHS.map((path) => ({
        source: `/:locale(en|zh|ja)${path === '/' ? '' : path}`,
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, s-maxage=300' },
        ],
      })),
    ];
  },
  async redirects() {
    return [
      {
        source: '/og-image.png',
        destination: '/og-image.jpg',
        permanent: true,
      },
      {
        source: '/object',
        destination: '/en',
        permanent: true,
      },
      ...PUBLIC_PATHS.map((path) => ({
        source: path,
        destination: path === '/' ? '/en' : `/en${path}`,
        permanent: true,
      })),
    ];
  },
};

export default withNextIntl(nextConfig);
