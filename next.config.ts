import type { NextConfig } from 'next';

// Static export is used only by the GitHub Pages workflow.
// Local `bun run dev` / `next start` keep the default server build.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const nextConfig: NextConfig =
  process.env.STATIC_EXPORT === '1'
    ? {
        output: 'export',
        trailingSlash: true,
        basePath: base || undefined,
        images: { unoptimized: true },
      }
    : {};

export default nextConfig;
