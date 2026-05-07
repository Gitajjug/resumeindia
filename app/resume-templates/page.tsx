import fs from 'fs'
import path from 'path'
import type { Metadata } from 'next'

function getSeoPages() {
  const filePath = path.join(process.cwd(), 'data', 'seo-pages.json')
  const fileContent = fs.readFileSync(filePath, 'utf8')
  return JSON.parse(fileContent)
}

export const metadata: Metadata = {
  title: 'Free Resume Templates for Indian Job Seekers',
  description: 'Browse 100+ free resume templates for every role and city in India',
}

interface GroupedPages {
  [role: string]: {
    role: string
    pages: {
      slug: string
      title: string
      targetRole: string
      targetLocation: string
      description: string
    }[]
  }
}

export default function ResumeTemplatesPage() {
  const seoPages = getSeoPages()

  const grouped: GroupedPages = {}

  seoPages.forEach((page: any) => {
    const role = page.targetRole
    if (!grouped[role]) {
      grouped[role] = { role, pages: [] }
    }
    grouped[role].pages.push(page)
  })

  const roles = Object.values(grouped)

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <header className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Free Resume Templates for Indian Job Seekers
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Browse 100+ free resume templates for every role and city in India
          </p>
        </header>

        <div className="space-y-12">
          {roles.map(group => (
            <section key={group.role}>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {group.role} Resume Templates
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.pages.map((page: any) => (
                  <a
                    key={page.slug}
                    href={`/resume-templates/${page.slug}`}
                    className="block p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all group"
                  >
                    <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {page.targetRole} in {page.targetLocation}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {page.description.slice(0, 80)}...
                    </p>
                    <span className="inline-block mt-2 text-sm text-blue-600 font-medium">
                      View Template →
                    </span>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <footer className="border-t border-gray-200 py-8 mt-16">
        <p className="text-center text-gray-500 text-sm">
          © 2025 ResumeIndia. Free resume builder for Indian job seekers.
        </p>
      </footer>
    </div>
  )
}
