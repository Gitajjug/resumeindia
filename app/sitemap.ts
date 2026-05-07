import { MetadataRoute } from 'next'
import fs from 'fs'
import path from 'path'

export default function sitemap(): MetadataRoute.Sitemap {
  const filePath = path.join(process.cwd(), 'data', 'seo-pages.json')
  const seoPages = JSON.parse(fs.readFileSync(filePath, 'utf8'))
  
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 
                  'http://localhost:3000'
  
  const staticPages = [
    { url: baseUrl, changeFrequency: 'monthly' as const, priority: 1.0 },
    { url: `${baseUrl}/resume-templates`, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${baseUrl}/auth/signup`, changeFrequency: 'monthly' as const, priority: 0.8 },
  ]
  
  const seoPageUrls = seoPages.map((page: any) => ({
    url: `${baseUrl}/resume-templates/${page.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))
  
  return [...staticPages, ...seoPageUrls]
}
