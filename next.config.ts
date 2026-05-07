import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['puppeteer']
  },
  images: {
    domains: ['voiiwwgpywuhkjnabyfq.supabase.co']
  }
}

export default nextConfig
