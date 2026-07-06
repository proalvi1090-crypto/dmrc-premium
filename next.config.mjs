/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'dmrc.edu.bd' },
      { protocol: 'https', hostname: 'portal.dmrc.edu.bd' },
      { protocol: 'https', hostname: 'play.google.com' }
    ]
  },
  experimental: {
    optimizePackageImports: ['lucide-react']
  }
};

export default nextConfig;
