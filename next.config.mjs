import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/**
 * `@splinetool/react-spline` v4 only exposes an `import` condition in its
 * package exports, which webpack's default client resolution rejects. Point
 * the bare specifier straight at the ESM build instead.
 */
const splineEntry = path.join(root, 'node_modules/@splinetool/react-spline/dist/react-spline.js');

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  webpack(config) {
    config.resolve.alias['@splinetool/react-spline'] = splineEntry;
    return config;
  },
};

export default nextConfig;
