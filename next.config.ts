import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Transpile leaflet for SSR compatibility
  transpilePackages: ['react-leaflet', 'leaflet'],
};

export default nextConfig;
