const isDev = process.env.NODE_ENV === 'development'

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  experimental: {
    webpackBuildWorker: true,
    parallelServerBuildTraces: true,
    parallelServerCompiles: true,
    optimizePackageImports: ['@tabler/icons-react', '@fortawesome/free-brands-svg-icons'],
  },
  ...(isDev ? {} : { output: 'export' }),
}

export default nextConfig
