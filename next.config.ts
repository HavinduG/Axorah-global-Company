import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Inline the (small, ~4 KB gzipped) global CSS into the HTML in production,
    // so it no longer blocks first render as a separate request.
    inlineCss: true,
  },
  // Put page metadata in <head> for every visitor instead of streaming it into <body>.
  htmlLimitedBots: /.*/,
  async redirects() {
    return [{ source: "/index", destination: "/", permanent: true }];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '**',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
