'use client'
import { useState } from 'react'
import Link from 'next/link'

const features = [
  { icon: '📄', title: 'ATS-Friendly', desc: 'Beat applicant tracking systems' },
  { icon: '⚡', title: 'Build in Minutes', desc: 'Fill and download instantly' },
  { icon: '🎨', title: 'Beautiful Templates', desc: 'Classic, Modern, Minimal' },
  { icon: '💾', title: 'Auto-Save', desc: 'Never lose your work' },
  { icon: '📱', title: 'Works Everywhere', desc: 'Desktop and mobile friendly' },
  { icon: '🆓', title: 'Free to Start', desc: 'No credit card required' },
]

const steps = [
  { step: 1, title: 'Sign up free', desc: 'Create account in 30 seconds' },
  { step: 2, title: 'Fill your details', desc: 'Add experience, skills, education' },
  { step: 3, title: 'Download PDF', desc: 'Get your professional resume instantly' },
]

const templates = [
  {
    id: 'classic',
    name: 'Classic',
    desc: 'Clean, ATS-friendly single column layout. Perfect for traditional industries.',
    preview: (
      <div style={{ width: '100%', height: '180px', background: 'white', border: '1px solid #e5e7eb', borderRadius: '4px', padding: '12px', overflow: 'hidden' }}>
        <div style={{ textAlign: 'center', marginBottom: '8px' }}>
          <div style={{ height: '10px', background: '#1f2937', borderRadius: '4px', width: '80px', margin: '0 auto 4px' }}></div>
          <div style={{ height: '6px', background: '#9ca3af', borderRadius: '4px', width: '120px', margin: '0 auto 4px' }}></div>
          <div style={{ height: '1px', background: '#1f2937', margin: '6px 0' }}></div>
        </div>
        <div style={{ marginBottom: '8px' }}>
          <div style={{ height: '6px', background: '#1f2937', borderRadius: '4px', width: '60px', marginBottom: '4px' }}></div>
          <div style={{ height: '5px', background: '#d1d5db', borderRadius: '4px', width: '100%', marginBottom: '3px' }}></div>
          <div style={{ height: '5px', background: '#d1d5db', borderRadius: '4px', width: '90%', marginBottom: '3px' }}></div>
          <div style={{ height: '5px', background: '#d1d5db', borderRadius: '4px', width: '75%' }}></div>
        </div>
        <div>
          <div style={{ height: '6px', background: '#1f2937', borderRadius: '4px', width: '70px', marginBottom: '4px' }}></div>
          <div style={{ height: '5px', background: '#d1d5db', borderRadius: '4px', width: '100%', marginBottom: '3px' }}></div>
          <div style={{ height: '5px', background: '#d1d5db', borderRadius: '4px', width: '80%' }}></div>
        </div>
      </div>
    ),
  },
  {
    id: 'modern',
    name: 'Modern',
    desc: 'Eye-catching sidebar design with accent colors. Great for creative roles.',
    preview: (
      <div style={{ width: '100%', height: '180px', background: 'white', border: '1px solid #e5e7eb', borderRadius: '4px', overflow: 'hidden', display: 'flex' }}>
        <div style={{ width: '35%', background: '#1e3a5f', padding: '10px' }}>
          <div style={{ height: '10px', background: 'white', borderRadius: '4px', width: '100%', marginBottom: '6px' }}></div>
          <div style={{ height: '5px', background: '#93c5fd', borderRadius: '4px', width: '80%', marginBottom: '3px' }}></div>
          <div style={{ height: '5px', background: '#93c5fd', borderRadius: '4px', width: '60%', marginBottom: '10px' }}></div>
          <div style={{ height: '5px', background: '#60a5fa', borderRadius: '4px', width: '100%', marginBottom: '3px' }}></div>
          <div style={{ height: '5px', background: '#93c5fd', borderRadius: '4px', width: '90%', marginBottom: '3px' }}></div>
          <div style={{ height: '5px', background: '#93c5fd', borderRadius: '4px', width: '70%' }}></div>
        </div>
        <div style={{ width: '65%', padding: '10px' }}>
          <div style={{ height: '6px', background: '#1e3a5f', borderRadius: '4px', width: '80px', marginBottom: '4px' }}></div>
          <div style={{ height: '5px', background: '#d1d5db', borderRadius: '4px', width: '100%', marginBottom: '3px' }}></div>
          <div style={{ height: '5px', background: '#d1d5db', borderRadius: '4px', width: '90%', marginBottom: '8px' }}></div>
          <div style={{ height: '6px', background: '#1e3a5f', borderRadius: '4px', width: '70px', marginBottom: '4px' }}></div>
          <div style={{ height: '5px', background: '#d1d5db', borderRadius: '4px', width: '100%', marginBottom: '3px' }}></div>
          <div style={{ height: '5px', background: '#d1d5db', borderRadius: '4px', width: '85%' }}></div>
        </div>
      </div>
    ),
  },
  {
    id: 'minimal',
    name: 'Minimal',
    desc: 'Elegant whitespace design with refined typography. Ideal for senior roles.',
    preview: (
      <div style={{ width: '100%', height: '180px', background: 'white', border: '1px solid #e5e7eb', borderRadius: '4px', padding: '16px', overflow: 'hidden' }}>
        <div style={{ marginBottom: '10px' }}>
          <div style={{ height: '12px', background: '#111827', borderRadius: '4px', width: '100px', marginBottom: '4px' }}></div>
          <div style={{ height: '5px', background: '#6b7280', borderRadius: '4px', width: '130px', marginBottom: '8px' }}></div>
          <div style={{ height: '1px', background: '#e5e7eb' }}></div>
        </div>
        <div style={{ marginBottom: '8px' }}>
          <div style={{ height: '5px', background: '#9ca3af', borderRadius: '4px', width: '50px', marginBottom: '6px' }}></div>
          <div style={{ height: '5px', background: '#d1d5db', borderRadius: '4px', width: '100%', marginBottom: '3px' }}></div>
          <div style={{ height: '5px', background: '#d1d5db', borderRadius: '4px', width: '85%' }}></div>
        </div>
        <div>
          <div style={{ height: '5px', background: '#9ca3af', borderRadius: '4px', width: '60px', marginBottom: '6px' }}></div>
          <div style={{ height: '5px', background: '#d1d5db', borderRadius: '4px', width: '100%', marginBottom: '3px' }}></div>
          <div style={{ height: '5px', background: '#d1d5db', borderRadius: '4px', width: '75%' }}></div>
        </div>
      </div>
    ),
  },
]

function ComingSoonBanner() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) setSubmitted(true)
  }

  return (
    <section className="w-full bg-gradient-to-r from-indigo-600 to-purple-700">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          <div className="flex-1">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full mb-4">
              Coming Soon
            </span>
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              ✨ AI-Powered ATS Score &amp; Job Match Analysis
            </h2>
            <p className="text-indigo-100 text-base leading-relaxed max-w-xl">
              Paste any job description and instantly see how well your resume matches. Get keyword suggestions, ATS compatibility score, and AI-generated improvements — tailored for Indian job portals like Naukri, Shine and Indeed.
            </p>
          </div>
          <div className="flex-shrink-0 w-full lg:w-auto">
            {submitted ? (
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-5 text-center border border-white/20">
                <p className="text-yellow-400 font-semibold text-lg">✅ You&apos;re on the list!</p>
                <p className="text-indigo-100 text-sm mt-1">We&apos;ll notify you when it launches.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <div className="flex flex-col gap-2">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      required
                      placeholder="Get notified when it launches"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full sm:w-64 px-4 py-3 rounded-lg border border-white/20 bg-white/10 text-white placeholder-indigo-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-sm"
                    />
                    <button
                      type="submit"
                      className="px-6 py-3 bg-yellow-400 hover:bg-yellow-300 text-indigo-900 font-semibold rounded-lg transition-colors text-sm whitespace-nowrap"
                    >
                      Notify Me
                    </button>
                  </div>
                  <p className="text-indigo-200 text-xs text-center sm:text-left">
                    Join 500+ job seekers on the waitlist
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-gray-900">
            ResumeIndia
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/resume-templates" className="text-sm text-gray-600 hover:text-gray-900">
              Templates
            </Link>
            <Link href="/auth/login" className="text-sm text-gray-600 hover:text-gray-900">
              Login
            </Link>
            <Link href="/auth/signup" className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
              Sign Up Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Build Your Professional Resume in Minutes
          </h1>
          <p className="text-lg lg:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Free resume builder for Indian job seekers. ATS-friendly templates. Download PDF instantly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <Link
              href="/auth/signup"
              className="px-8 py-3.5 bg-blue-600 text-white text-base font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
            >
              Create Free Resume
            </Link>
            <Link
              href="/resume-templates"
              className="px-8 py-3.5 border-2 border-gray-300 text-gray-700 text-base font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors"
            >
              View Templates
            </Link>
          </div>
          <p className="text-sm text-gray-500">
            No credit card required • Free forever
          </p>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-base text-gray-500 mb-8">Trusted by job seekers across India</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">10,000+</div>
              <div className="text-gray-600">Users</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">50,000+</div>
              <div className="text-gray-600">Resumes Created</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">3</div>
              <div className="text-gray-600">Professional Templates</div>
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon Banner */}
      <ComingSoonBanner />

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Everything you need to land your dream job
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            How it works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.step} className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white text-lg font-bold flex items-center justify-center mb-4">
                  {s.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
            Professional templates for every role
          </h2>
          <p className="text-gray-600 text-center mb-12">
            Choose from three carefully designed templates to match your industry and experience level.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {templates.map((t) => (
              <div key={t.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow" style={{position:'relative'}}>
                {t.id === 'minimal' ? (
                  <span style={{
                    position:'absolute',
                    top:'10px',
                    right:'10px',
                    background:'#7e22ce',
                    color:'white',
                    fontSize:'11px',
                    fontWeight:'700',
                    padding:'3px 10px',
                    borderRadius:'999px',
                    zIndex:10
                  }}>Pro</span>
                ) : (
                  <span style={{
                    position:'absolute',
                    top:'10px',
                    right:'10px',
                    background:'#166534',
                    color:'white',
                    fontSize:'11px',
                    fontWeight:'700',
                    padding:'3px 10px',
                    borderRadius:'999px',
                    zIndex:10
                  }}>Free</span>
                )}
                <div className="relative mb-4">
                  {t.preview}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{t.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{t.desc}</p>
                <Link
                  href="/auth/signup"
                  className="block w-full py-2.5 bg-blue-600 text-white text-sm font-medium text-center rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Use This Template
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to build your resume?
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Takes less than 5 minutes
          </p>
          <Link
            href="/auth/signup"
            className="inline-block px-10 py-4 bg-white text-blue-600 text-base font-semibold rounded-lg hover:bg-blue-50 transition-colors shadow-lg"
          >
            Create Free Resume Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-xl font-bold text-gray-900">ResumeIndia</div>
            <div className="flex items-center gap-6">
              <Link href="/" className="text-sm text-gray-600 hover:text-gray-900">Home</Link>
              <Link href="/resume-templates" className="text-sm text-gray-600 hover:text-gray-900">Templates</Link>
              <Link href="/auth/signup" className="text-sm text-gray-600 hover:text-gray-900">Sign Up</Link>
              <Link href="/auth/login" className="text-sm text-gray-600 hover:text-gray-900">Login</Link>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-500 mb-2">
              © 2025 ResumeIndia. Free resume builder for Indian job seekers.
            </p>
            <p className="text-sm text-gray-500">
              Made with ❤️ in India
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
