'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useUser } from '@/components/AuthProvider'
import { supabase } from '@/lib/supabase'

export default function TemplatesPage() {
  const { user, plan } = useUser()
  const router = useRouter()
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)

  async function createResume(templateId: string) {
    if (!user) return

    if (plan === 'free' && templateId === 'minimal') {
      setShowUpgradeModal(true)
      return
    }

    if (plan === 'free') {
      const { data: resumes } = await supabase
        .from('resumes')
        .select('id')
        .eq('user_id', user.id)

      if (resumes && resumes.length >= 3) {
        setShowUpgradeModal(true)
        return
      }
    }

    const { data, error } = await supabase
      .from('resumes')
      .insert({
        user_id: user.id,
        title: 'Untitled Resume',
        template_id: templateId,
        content: {},
      })
      .select()
      .single()

    if (!error && data) {
      router.push(`/dashboard/resume/${data.id}/edit`)
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Choose a Template</h1>
        <p className="text-gray-500 mt-1">Select a template to use when creating your next resume</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Classic Template */}
        <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow relative">
          <span style={{position:'absolute', top:'10px', right:'10px', background:'#22c55e', color:'white', fontSize:'11px', fontWeight:'bold', padding:'2px 8px', borderRadius:'999px'}}>
            Free
          </span>
          <div style={{width:'100%', height:'180px', background:'white', border:'1px solid #e5e7eb', borderRadius:'4px', padding:'12px', overflow:'hidden'}}>
            <div style={{textAlign:'center', marginBottom:'8px'}}>
              <div style={{height:'10px', background:'#1f2937', borderRadius:'4px', width:'80px', margin:'0 auto 4px'}}></div>
              <div style={{height:'6px', background:'#9ca3af', borderRadius:'4px', width:'120px', margin:'0 auto 4px'}}></div>
              <div style={{height:'1px', background:'#1f2937', margin:'6px 0'}}></div>
            </div>
            <div style={{marginBottom:'8px'}}>
              <div style={{height:'6px', background:'#1f2937', borderRadius:'4px', width:'60px', marginBottom:'4px'}}></div>
              <div style={{height:'5px', background:'#d1d5db', borderRadius:'4px', width:'100%', marginBottom:'3px'}}></div>
              <div style={{height:'5px', background:'#d1d5db', borderRadius:'4px', width:'90%', marginBottom:'3px'}}></div>
              <div style={{height:'5px', background:'#d1d5db', borderRadius:'4px', width:'75%'}}></div>
            </div>
            <div>
              <div style={{height:'6px', background:'#1f2937', borderRadius:'4px', width:'70px', marginBottom:'4px'}}></div>
              <div style={{height:'5px', background:'#d1d5db', borderRadius:'4px', width:'100%', marginBottom:'3px'}}></div>
              <div style={{height:'5px', background:'#d1d5db', borderRadius:'4px', width:'80%'}}></div>
            </div>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-gray-900">Classic</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">Clean, ATS-friendly single column layout. Perfect for traditional industries.</p>
          <button
            onClick={() => createResume('classic')}
            className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Use Template
          </button>
        </div>

        {/* Modern Template */}
        <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow relative">
          <span style={{position:'absolute', top:'10px', right:'10px', background:'#22c55e', color:'white', fontSize:'11px', fontWeight:'bold', padding:'2px 8px', borderRadius:'999px'}}>
            Free
          </span>
          <div style={{width:'100%', height:'180px', background:'white', border:'1px solid #e5e7eb', borderRadius:'4px', overflow:'hidden', display:'flex'}}>
            <div style={{width:'35%', background:'#1e3a5f', padding:'10px'}}>
              <div style={{height:'10px', background:'white', borderRadius:'4px', width:'100%', marginBottom:'6px'}}></div>
              <div style={{height:'5px', background:'#93c5fd', borderRadius:'4px', width:'80%', marginBottom:'3px'}}></div>
              <div style={{height:'5px', background:'#93c5fd', borderRadius:'4px', width:'60%', marginBottom:'10px'}}></div>
              <div style={{height:'5px', background:'#60a5fa', borderRadius:'4px', width:'100%', marginBottom:'3px'}}></div>
              <div style={{height:'5px', background:'#93c5fd', borderRadius:'4px', width:'90%', marginBottom:'3px'}}></div>
              <div style={{height:'5px', background:'#93c5fd', borderRadius:'4px', width:'70%'}}></div>
            </div>
            <div style={{width:'65%', padding:'10px'}}>
              <div style={{height:'6px', background:'#1e3a5f', borderRadius:'4px', width:'80px', marginBottom:'4px'}}></div>
              <div style={{height:'5px', background:'#d1d5db', borderRadius:'4px', width:'100%', marginBottom:'3px'}}></div>
              <div style={{height:'5px', background:'#d1d5db', borderRadius:'4px', width:'90%', marginBottom:'8px'}}></div>
              <div style={{height:'6px', background:'#1e3a5f', borderRadius:'4px', width:'70px', marginBottom:'4px'}}></div>
              <div style={{height:'5px', background:'#d1d5db', borderRadius:'4px', width:'100%', marginBottom:'3px'}}></div>
              <div style={{height:'5px', background:'#d1d5db', borderRadius:'4px', width:'85%'}}></div>
            </div>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-gray-900">Modern</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">Eye-catching sidebar design with accent colors. Great for creative roles.</p>
          <button
            onClick={() => createResume('modern')}
            className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Use Template
          </button>
        </div>

        {/* Minimal Template */}
        <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow relative">
          <span className="absolute top-3 right-3 bg-purple-100 text-purple-700 text-xs font-semibold px-2 py-1 rounded-full">
            Pro
          </span>
          <div style={{width:'100%', height:'180px', background:'white', border:'1px solid #e5e7eb', borderRadius:'4px', padding:'16px', overflow:'hidden'}}>
            <div style={{marginBottom:'10px'}}>
              <div style={{height:'12px', background:'#111827', borderRadius:'4px', width:'100px', marginBottom:'4px'}}></div>
              <div style={{height:'5px', background:'#6b7280', borderRadius:'4px', width:'130px', marginBottom:'8px'}}></div>
              <div style={{height:'1px', background:'#e5e7eb'}}></div>
            </div>
            <div style={{marginBottom:'8px'}}>
              <div style={{height:'5px', background:'#9ca3af', borderRadius:'4px', width:'50px', marginBottom:'6px'}}></div>
              <div style={{height:'5px', background:'#d1d5db', borderRadius:'4px', width:'100%', marginBottom:'3px'}}></div>
              <div style={{height:'5px', background:'#d1d5db', borderRadius:'4px', width:'85%'}}></div>
            </div>
            <div>
              <div style={{height:'5px', background:'#9ca3af', borderRadius:'4px', width:'60px', marginBottom:'6px'}}></div>
              <div style={{height:'5px', background:'#d1d5db', borderRadius:'4px', width:'100%', marginBottom:'3px'}}></div>
              <div style={{height:'5px', background:'#d1d5db', borderRadius:'4px', width:'75%'}}></div>
            </div>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-gray-900">Minimal</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">Elegant whitespace design with refined typography. Ideal for senior roles.</p>
          {plan === 'pro' ? (
            <button
              onClick={() => createResume('minimal')}
              className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Use Template
            </button>
          ) : (
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="w-full py-2 border-2 border-purple-200 text-purple-600 rounded-lg text-sm font-medium hover:bg-purple-50 transition-colors"
            >
              Upgrade to Pro
            </button>
          )}
        </div>
      </div>

      {showUpgradeModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-xl">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Upgrade to Pro</h2>
            <p className="text-gray-600 mb-6">
              Free accounts are limited to 3 resumes. Upgrade to Pro to create unlimited resumes and unlock premium templates.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                Maybe Later
              </button>
              <button
                onClick={() => router.push('/dashboard/billing')}
                className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
