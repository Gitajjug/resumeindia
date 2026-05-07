import { notFound } from 'next/navigation'
import fs from 'fs'
import path from 'path'
import type { Metadata } from 'next'

interface PageProps {
  params: { slug: string }
}

function getSeoPages() {
  const filePath = path.join(process.cwd(), 'data', 'seo-pages.json')
  const fileContent = fs.readFileSync(filePath, 'utf8')
  return JSON.parse(fileContent)
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const filePath = path.join(process.cwd(), 'data', 'seo-pages.json')
  const seoPages = JSON.parse(fs.readFileSync(filePath, 'utf8'))
  const page = seoPages.find((p: any) => p.slug === slug)
  if (!page) return {}
  return {
    title: page.title,
    description: page.description,
  }
}

export default async function ResumeTemplatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const filePath = path.join(process.cwd(), 'data', 'seo-pages.json')
  const seoPages = JSON.parse(fs.readFileSync(filePath, 'utf8'))
  const page = seoPages.find((p: any) => p.slug === slug)

  if (!page) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <header className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {page.title}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {page.description}
          </p>
          <div className="flex gap-4 justify-center mt-8">
            <a
              href="/auth/signup"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Create Free Resume
            </a>
            <a
              href="/auth/signup"
              className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              View Templates
            </a>
          </div>
        </header>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Why use ResumeIndia for your {page.targetRole} resume?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">ATS-Friendly Templates</h3>
              <p className="text-gray-600">
                Beat the applicant tracking system with our optimized resume formats
              </p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Build in Minutes</h3>
              <p className="text-gray-600">
                Fill in your details and download a professional PDF instantly
              </p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="text-4xl mb-4">🆓</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Free to Start</h3>
              <p className="text-gray-600">
                Create your resume for free. Upgrade to Pro for watermark-free downloads
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Choose your template
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="bg-gray-100 h-48 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-400">Classic Template</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Classic</h3>
              <p className="text-gray-600 text-sm mb-4">Clean and ATS friendly — Free</p>
              <a
                href="/auth/signup"
                className="block w-full py-2 bg-blue-600 text-white rounded-lg text-center font-medium hover:bg-blue-700 transition-colors"
              >
                Use This Template
              </a>
            </div>
            <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="bg-gray-100 h-48 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-400">Modern Template</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Modern</h3>
              <p className="text-gray-600 text-sm mb-4">Sidebar with accent color — Free</p>
              <a
                href="/auth/signup"
                className="block w-full py-2 bg-blue-600 text-white rounded-lg text-center font-medium hover:bg-blue-700 transition-colors"
              >
                Use This Template
              </a>
            </div>
            <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow relative">
              <div className="absolute top-4 right-4 bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
                Pro
              </div>
              <div className="bg-gray-100 h-48 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-400">Minimal Template</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Minimal</h3>
              <p className="text-gray-600 text-sm mb-4">Elegant whitespace — Pro</p>
              <a
                href="/auth/signup"
                className="block w-full py-2 bg-blue-600 text-white rounded-lg text-center font-medium hover:bg-blue-700 transition-colors"
              >
                Use This Template
              </a>
            </div>
          </div>
        </section>

        <section className="bg-blue-50 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to build your {page.targetRole} resume?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto">
            Join thousands of job seekers who built their resume with ResumeIndia
          </p>
          <a
            href="/auth/signup"
            className="inline-block px-10 py-4 bg-blue-600 text-white rounded-xl text-xl font-bold hover:bg-blue-700 transition-colors shadow-lg"
          >
            Create My Free Resume
          </a>
        </section>
      </div>

      <footer className="border-t border-gray-200 py-8">
        <p className="text-center text-gray-500 text-sm">
          © 2025 ResumeIndia. Free resume builder for Indian job seekers.
        </p>
      </footer>
    </div>
  )
}
