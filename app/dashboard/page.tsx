'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useUser } from '@/components/AuthProvider'
import { supabase } from '@/lib/supabase'
import type { Resume } from '@/types/index'

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  const day = String(d.getDate()).padStart(2, '0')
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const month = months[d.getMonth()]
  const year = d.getFullYear()
  return `${day} ${month} ${year}`
}

export default function DashboardPage() {
  const { user, plan, loading: userLoading } = useUser()
  const router = useRouter()
  const [resumes, setResumes] = useState<Resume[]>([])
  const [loading, setLoading] = useState(true)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 5000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!user?.id) {
      setResumes([])
      setLoading(false)
      return
    }

    let cancelled = false

    async function fetchResumes() {
      setLoading(true)
      try {
        const { data, error } = await supabase
          .from('resumes')
          .select('*')
          .eq('user_id', user!.id)
          .order('updated_at', { ascending: false })

        if (cancelled) return

        if (error) {
          console.error('Failed to fetch resumes:', error.message)
          setResumes([])
        } else {
          setResumes(data || [])
        }
      } catch (err) {
        if (!cancelled) {
          console.error('Failed to fetch resumes:', err)
          setResumes([])
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchResumes()

    return () => {
      cancelled = true
    }
  }, [user?.id])

  async function createResume() {
    if (!user) return

    if (plan === 'free' && resumes.length >= 3) {
      setShowUpgradeModal(true)
      fetch('/api/email/limit-reached', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: user.email, 
          name: user.user_metadata?.full_name || 'there' 
        })
      }).catch(console.error)
      return
    }

    const { data, error } = await supabase
      .from('resumes')
      .insert({
        user_id: user.id,
        title: 'Untitled Resume',
        template_id: 'classic',
        content: {},
      })
      .select()
      .single()

    if (!error && data) {
      router.push(`/dashboard/resume/${data.id}/edit`)
    }
  }

  async function deleteResume(id: string) {
    if (!confirm('Are you sure?')) return

    const { error } = await supabase
      .from('resumes')
      .delete()
      .eq('id', id)

    if (!error) {
      setResumes((prev) => prev.filter((r) => r.id !== id))
    }
  }

  if (loading || userLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-300 border-t-blue-600" />
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">My Resumes</h1>
        <button
          onClick={createResume}
          className="px-5 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          Create New Resume
        </button>
      </div>

      {plan === 'free' && (
        <div style={{marginBottom:'16px', padding:'12px 16px', background:'#f9fafb', borderRadius:'8px', border:'1px solid #e5e7eb'}}>
          <div style={{display:'flex', justifyContent:'space-between', marginBottom:'6px'}}>
            <span style={{fontSize:'14px', color:'#374151', fontWeight:'500'}}>
              {resumes.length} of 3 resumes used
            </span>
            <a href="/dashboard/billing" style={{fontSize:'14px', color:'#4f46e5', fontWeight:'500', textDecoration:'none'}}>
              Upgrade for unlimited →
            </a>
          </div>
          <div style={{height:'6px', background:'#e5e7eb', borderRadius:'999px', overflow:'hidden'}}>
            <div style={{
              height:'100%', 
              borderRadius:'999px',
              background: resumes.length >= 3 ? '#ef4444' : '#4f46e5',
              width: `${Math.min((resumes.length / 3) * 100, 100)}%`,
              transition:'width 0.3s ease'
            }}></div>
          </div>
        </div>
      )}

      {plan === 'pro' && (
        <div style={{marginBottom:'16px', padding:'10px 16px', background:'#f0fdf4', borderRadius:'8px', border:'1px solid #bbf7d0', display:'flex', alignItems:'center', gap:'8px'}}>
          <span style={{fontSize:'16px'}}>👑</span>
          <span style={{fontSize:'14px', color:'#166534', fontWeight:'500'}}>
            Unlimited resumes (Pro)
          </span>
        </div>
      )}

      {resumes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 mb-4 rounded-full bg-gray-100 flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-gray-500 text-lg">You have no resumes yet. Create your first one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumes.map((resume) => (
            <div
              key={resume.id}
              className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-1 truncate">
                {resume.title}
              </h3>
              {resume.template_id === 'classic' && (
                <span style={{display:'inline-block', padding:'2px 8px', borderRadius:'999px', fontSize:'11px', fontWeight:'600', background:'#f3f4f6', color:'#374151', marginBottom:'4px'}}>Classic</span>
              )}
              {resume.template_id === 'modern' && (
                <span style={{display:'inline-block', padding:'2px 8px', borderRadius:'999px', fontSize:'11px', fontWeight:'600', background:'#dbeafe', color:'#1d4ed8', marginBottom:'4px'}}>Modern</span>
              )}
              {resume.template_id === 'minimal' && (
                <span style={{display:'inline-block', padding:'2px 8px', borderRadius:'999px', fontSize:'11px', fontWeight:'600', background:'#ede9fe', color:'#6d28d9', marginBottom:'4px'}}>Minimal</span>
              )}
              <p className="text-sm text-gray-500 capitalize mb-1">
                {resume.template_id} template
              </p>
              <p className="text-xs text-gray-400 mb-4">
                Updated {formatDate(resume.updated_at)}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => router.push(`/dashboard/resume/${resume.id}/edit`)}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteResume(resume.id)}
                  className="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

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
