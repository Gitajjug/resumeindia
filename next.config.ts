import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  serverExternalPackages: ['puppeteer'],
  images: {
    domains: ['voiiwwgpywuhkjnabyfq.supabase.co']
  }
}

export default nextConfig
