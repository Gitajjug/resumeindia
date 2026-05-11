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

        <section style={{padding:'60px 20px', background:'#f8fafc'}}>
          <div style={{maxWidth:'1100px', margin:'0 auto'}}>
            <h2 style={{textAlign:'center', fontSize:'28px',
                        fontWeight:'700', color:'#1e293b',
                        marginBottom:'40px'}}>
              Choose your template
            </h2>
            <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)',
                         gap:'24px'}}>

              {/* Classic Card */}
              <div style={{background:'white', borderRadius:'12px',
                           overflow:'hidden', boxShadow:'0 4px 6px rgba(0,0,0,0.07)',
                           border:'2px solid #e2e8f0', transition:'transform 0.2s',
                           cursor:'pointer', position:'relative'}}>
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
                {/* Preview */}
                <div style={{background:'#f1f5f9', padding:'20px', height:'200px',
                             display:'flex', alignItems:'center', justifyContent:'center',
                             borderBottom:'1px solid #e2e8f0'}}>
                  <div style={{background:'white', width:'140px', height:'160px',
                               borderRadius:'4px', padding:'10px',
                               boxShadow:'0 2px 8px rgba(0,0,0,0.1)'}}>
                    <div style={{height:'8px', background:'#1e293b',
                                 borderRadius:'4px', width:'80px',
                                 margin:'0 auto 4px'}}></div>
                    <div style={{height:'5px', background:'#94a3b8',
                                 borderRadius:'4px', width:'100px',
                                 margin:'0 auto 8px'}}></div>
                    <div style={{height:'1px', background:'#e2e8f0',
                                 marginBottom:'8px'}}></div>
                    <div style={{height:'4px', background:'#475569',
                                 borderRadius:'4px', width:'60px',
                                 marginBottom:'4px'}}></div>
                    <div style={{height:'3px', background:'#cbd5e1',
                                 borderRadius:'4px', width:'100%',
                                 marginBottom:'3px'}}></div>
                    <div style={{height:'3px', background:'#cbd5e1',
                                 borderRadius:'4px', width:'90%',
                                 marginBottom:'3px'}}></div>
                    <div style={{height:'3px', background:'#cbd5e1',
                                 borderRadius:'4px', width:'95%',
                                 marginBottom:'8px'}}></div>
                    <div style={{height:'4px', background:'#475569',
                                 borderRadius:'4px', width:'70px',
                                 marginBottom:'4px'}}></div>
                    <div style={{height:'3px', background:'#cbd5e1',
                                 borderRadius:'4px', width:'100%',
                                 marginBottom:'3px'}}></div>
                    <div style={{height:'3px', background:'#cbd5e1',
                                 borderRadius:'4px', width:'85%'}}></div>
                  </div>
                </div>
                {/* Info */}
                <div style={{padding:'16px'}}>
                  <div style={{display:'flex', justifyContent:'space-between',
                               alignItems:'center', marginBottom:'6px'}}>
                    <h3 style={{margin:0, fontSize:'16px', fontWeight:'700',
                                color:'#1e293b'}}>Classic</h3>
                    <span style={{background:'#dcfce7', color:'#166534',
                                  fontSize:'11px', fontWeight:'600',
                                  padding:'2px 8px', borderRadius:'999px'}}>Free</span>
                  </div>
                  <p style={{margin:'0 0 12px', fontSize:'13px', color:'#64748b'}}>
                    Clean, ATS-friendly single column layout
                  </p>
                  <a href="/auth/signup" style={{display:'block', textAlign:'center',
                     background:'#4f46e5', color:'white', padding:'8px',
                     borderRadius:'6px', textDecoration:'none', fontSize:'14px',
                     fontWeight:'600'}}>Use This Template</a>
                </div>
              </div>

              {/* Modern Card */}
              <div style={{background:'white', borderRadius:'12px',
                           overflow:'hidden', boxShadow:'0 4px 6px rgba(0,0,0,0.07)',
                           border:'2px solid #e2e8f0', position:'relative'}}>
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
                {/* Preview */}
                <div style={{background:'#f1f5f9', padding:'20px', height:'200px',
                             display:'flex', alignItems:'center', justifyContent:'center',
                             borderBottom:'1px solid #e2e8f0'}}>
                  <div style={{background:'white', width:'140px', height:'160px',
                               borderRadius:'4px', overflow:'hidden',
                               boxShadow:'0 2px 8px rgba(0,0,0,0.1)',
                               display:'flex'}}>
                    <div style={{width:'45px', background:'#1e3a5f', padding:'8px 6px'}}>
                      <div style={{height:'6px', background:'white', borderRadius:'3px',
                                   marginBottom:'4px'}}></div>
                      <div style={{height:'3px', background:'#93c5fd', borderRadius:'3px',
                                   marginBottom:'3px'}}></div>
                      <div style={{height:'3px', background:'#93c5fd', borderRadius:'3px',
                                   marginBottom:'10px', width:'70%'}}></div>
                      <div style={{height:'3px', background:'#60a5fa', borderRadius:'3px',
                                   marginBottom:'3px'}}></div>
                      <div style={{height:'3px', background:'#93c5fd', borderRadius:'3px',
                                   marginBottom:'3px'}}></div>
                      <div style={{height:'3px', background:'#93c5fd', borderRadius:'3px',
                                   width:'80%'}}></div>
                    </div>
                    <div style={{flex:1, padding:'8px 6px'}}>
                      <div style={{height:'5px', background:'#1e3a5f', borderRadius:'3px',
                                   width:'70px', marginBottom:'4px'}}></div>
                      <div style={{height:'3px', background:'#cbd5e1', borderRadius:'3px',
                                   marginBottom:'2px'}}></div>
                      <div style={{height:'3px', background:'#cbd5e1', borderRadius:'3px',
                                   marginBottom:'2px', width:'90%'}}></div>
                      <div style={{height:'3px', background:'#cbd5e1', borderRadius:'3px',
                                   marginBottom:'8px', width:'80%'}}></div>
                      <div style={{height:'5px', background:'#1e3a5f', borderRadius:'3px',
                                   width:'60px', marginBottom:'4px'}}></div>
                      <div style={{height:'3px', background:'#cbd5e1', borderRadius:'3px',
                                   marginBottom:'2px'}}></div>
                      <div style={{height:'3px', background:'#cbd5e1', borderRadius:'3px',
                                   width:'85%'}}></div>
                    </div>
                  </div>
                </div>
                {/* Info */}
                <div style={{padding:'16px'}}>
                  <div style={{display:'flex', justifyContent:'space-between',
                               alignItems:'center', marginBottom:'6px'}}>
                    <h3 style={{margin:0, fontSize:'16px', fontWeight:'700',
                                color:'#1e293b'}}>Modern</h3>
                    <span style={{background:'#dcfce7', color:'#166534',
                                  fontSize:'11px', fontWeight:'600',
                                  padding:'2px 8px', borderRadius:'999px'}}>Free</span>
                  </div>
                  <p style={{margin:'0 0 12px', fontSize:'13px', color:'#64748b'}}>
                    Eye-catching sidebar design with accent colors
                  </p>
                  <a href="/auth/signup" style={{display:'block', textAlign:'center',
                     background:'#4f46e5', color:'white', padding:'8px',
                     borderRadius:'6px', textDecoration:'none', fontSize:'14px',
                     fontWeight:'600'}}>Use This Template</a>
                </div>
              </div>

              {/* Minimal Card */}
              <div style={{background:'white', borderRadius:'12px',
                           overflow:'hidden', boxShadow:'0 4px 6px rgba(0,0,0,0.07)',
                           border:'2px solid #e2e8f0', position:'relative'}}>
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
                {/* Preview */}
                <div style={{background:'#f1f5f9', padding:'20px', height:'200px',
                             display:'flex', alignItems:'center', justifyContent:'center',
                             borderBottom:'1px solid #e2e8f0'}}>
                  <div style={{background:'white', width:'140px', height:'160px',
                               borderRadius:'4px', padding:'12px',
                               boxShadow:'0 2px 8px rgba(0,0,0,0.1)'}}>
                    <div style={{height:'10px', background:'#0f172a',
                                 borderRadius:'4px', width:'90px',
                                 marginBottom:'4px'}}></div>
                    <div style={{height:'4px', background:'#94a3b8',
                                 borderRadius:'4px', width:'110px',
                                 marginBottom:'10px'}}></div>
                    <div style={{height:'1px', background:'#f1f5f9',
                                 marginBottom:'10px'}}></div>
                    <div style={{height:'3px', background:'#94a3b8',
                                 borderRadius:'4px', width:'40px',
                                 marginBottom:'6px'}}></div>
                    <div style={{height:'3px', background:'#e2e8f0',
                                 borderRadius:'4px', width:'100%',
                                 marginBottom:'3px'}}></div>
                    <div style={{height:'3px', background:'#e2e8f0',
                                 borderRadius:'4px', width:'88%',
                                 marginBottom:'10px'}}></div>
                    <div style={{height:'3px', background:'#94a3b8',
                                 borderRadius:'4px', width:'50px',
                                 marginBottom:'6px'}}></div>
                    <div style={{height:'3px', background:'#e2e8f0',
                                 borderRadius:'4px', width:'100%',
                                 marginBottom:'3px'}}></div>
                    <div style={{height:'3px', background:'#e2e8f0',
                                 borderRadius:'4px', width:'75%'}}></div>
                  </div>
                </div>
                {/* Info */}
                <div style={{padding:'16px'}}>
                  <div style={{display:'flex', justifyContent:'space-between',
                               alignItems:'center', marginBottom:'6px'}}>
                    <h3 style={{margin:0, fontSize:'16px', fontWeight:'700',
                                color:'#1e293b'}}>Minimal</h3>
                    <span style={{background:'#f3e8ff', color:'#7e22ce',
                                  fontSize:'11px', fontWeight:'600',
                                  padding:'2px 8px', borderRadius:'999px'}}>Pro</span>
                  </div>
                  <p style={{margin:'0 0 12px', fontSize:'13px', color:'#64748b'}}>
                    Elegant whitespace design with refined typography
                  </p>
                  <a href="/auth/signup" style={{display:'block', textAlign:'center',
                     background:'#4f46e5', color:'white', padding:'8px',
                     borderRadius:'6px', textDecoration:'none', fontSize:'14px',
                     fontWeight:'600'}}>Use This Template</a>
                </div>
              </div>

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
