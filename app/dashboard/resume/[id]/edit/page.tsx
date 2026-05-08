'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useUser } from '@/components/AuthProvider'
import { supabase } from '@/lib/supabase'
import type { Resume, ResumeContent, Experience, Education } from '@/types/index'

const TEMPLATES = [
  { id: 'classic', name: 'Classic' },
  { id: 'modern', name: 'Modern' },
  { id: 'minimal', name: 'Minimal' },
]

const defaultContent: ResumeContent = {
  personal: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    website: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
}

type SaveStatus = '' | 'Saving...' | 'Saved ✓' | 'Save failed ✗'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h3 className="text-base font-semibold text-gray-900 mb-4">{title}</h3>
      {children}
    </div>
  )
}

function TextInput({
  label,
  value,
  onChange,
  onBlur,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (val: string) => void
  onBlur?: () => void
  type?: string
}) {
  return (
    <div className="mb-3">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
  )
}

export default function ResumeEditorPage() {
  const router = useRouter()
  const params = useParams()
  const { user, plan, loading: authLoading } = useUser()
  const resumeId = params.id as string

  const [resume, setResume] = useState<Resume | null>(null)
  const [content, setContent] = useState<ResumeContent>(defaultContent)
  const [title, setTitle] = useState('Untitled Resume')
  const [titleEdited, setTitleEdited] = useState(false)
  const [editingTitle, setEditingTitle] = useState(false)
  const [titleInput, setTitleInput] = useState('')
  const [template, setTemplate] = useState('classic')
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('')
  const [loading, setLoading] = useState(true)
  const [newSkill, setNewSkill] = useState('')
  const [downloading, setDownloading] = useState(false)
  const [duplicating, setDuplicating] = useState(false)
  const contentChangedRef = useRef(false)
  const skipSaveRef = useRef(false)

  useEffect(() => {
    if (authLoading || !user) return
    loadResume()
  }, [user, authLoading])

  async function loadResume() {
    if (!user) return

    const { data, error } = await supabase
      .from('resumes')
      .select('*')
      .eq('id', resumeId)
      .eq('user_id', user.id)
      .single()

    if (error || !data) {
      router.push('/dashboard')
      return
    }

    const r = data as Resume
    setResume(r)
    setTemplate(r.template_id)
    if (!titleEdited) {
      setTitle(r.title || 'Untitled Resume')
    }
    setContent({
      personal: {
        name: r.content?.personal?.name || '',
        title: r.content?.personal?.title || '',
        email: r.content?.personal?.email || '',
        phone: r.content?.personal?.phone || '',
        location: r.content?.personal?.location || '',
        linkedin: r.content?.personal?.linkedin || '',
        website: r.content?.personal?.website || '',
      },
      summary: r.content?.summary || '',
      experience: r.content?.experience || [],
      education: r.content?.education || [],
      skills: r.content?.skills || [],
    })
    setLoading(false)
  }

  const saveResume = useCallback(async () => {
    if (!resume || !contentChangedRef.current) return

    setSaveStatus('Saving...')
    skipSaveRef.current = true

    const { error } = await supabase
      .from('resumes')
      .update({
        title,
        template_id: template,
        content,
        updated_at: new Date().toISOString(),
      })
      .eq('id', resumeId)

    if (!error) {
      setSaveStatus('Saved ✓')
      contentChangedRef.current = false
      setTimeout(() => {
        if (saveStatus !== 'Save failed ✗') setSaveStatus('')
      }, 2000)
    } else {
      setSaveStatus('Save failed ✗')
    }
    skipSaveRef.current = false
  }, [resume, title, template, content, resumeId])

  useEffect(() => {
    const interval = setInterval(() => {
      if (contentChangedRef.current && !skipSaveRef.current) {
        saveResume()
      }
    }, 30000)
    return () => clearInterval(interval)
  }, [saveResume])

  function markChanged() {
    contentChangedRef.current = true
    if (saveStatus === 'Saved ✓' || saveStatus === '') setSaveStatus('')
  }

  function updatePersonal(field: keyof ResumeContent['personal'], value: string) {
    setContent((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }))
    markChanged()
  }

  function updateSummary(value: string) {
    if (value.length <= 500) {
      setContent((prev) => ({ ...prev, summary: value }))
      markChanged()
    }
  }

  function updateExperience(index: number, field: keyof Experience, value: string) {
    setContent((prev) => {
      const exp = [...prev.experience]
      exp[index] = { ...exp[index], [field]: value }
      return { ...prev, experience: exp }
    })
    markChanged()
  }

  function addExperience() {
    if (content.experience.length >= 5) return
    setContent((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        { company: '', role: '', startDate: '', endDate: '', description: '' },
      ],
    }))
    markChanged()
  }

  function removeExperience(index: number) {
    setContent((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index),
    }))
    markChanged()
  }

  function updateEducation(index: number, field: keyof Education, value: string) {
    setContent((prev) => {
      const edu = [...prev.education]
      edu[index] = { ...edu[index], [field]: value }
      return { ...prev, education: edu }
    })
    markChanged()
  }

  function addEducation() {
    if (content.education.length >= 3) return
    setContent((prev) => ({
      ...prev,
      education: [...prev.education, { institution: '', degree: '', field: '', year: '' }],
    }))
    markChanged()
  }

  function removeEducation(index: number) {
    setContent((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }))
    markChanged()
  }

  function addSkill() {
    const skill = newSkill.trim()
    if (!skill || content.skills.length >= 20) return
    setContent((prev) => ({ ...prev, skills: [...prev.skills, skill] }))
    setNewSkill('')
    markChanged()
  }

  function removeSkill(index: number) {
    setContent((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }))
    markChanged()
  }

  async function handleTitleSave() {
    setTitle(titleInput)
    setTitleEdited(true)
    setEditingTitle(false)
    await supabase
      .from('resumes')
      .update({ title: titleInput })
      .eq('id', resumeId)
    setSaveStatus('')
    contentChangedRef.current = false
  }

  function handleTemplateChange(val: string) {
    if (val === 'minimal' && plan !== 'pro') {
      alert('Minimal template is a Pro feature. Upgrade to Pro to use it!')
      return
    }
    setTemplate(val)
    markChanged()
    setTimeout(() => saveResume(), 500)
  }

  async function downloadPDF() {
    setDownloading(true)
    try {
      const response = await fetch('/api/resume/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content,
          templateId: template,
          isPro: plan === 'pro',
        }),
      })

      if (!response.ok) throw new Error('Failed to generate PDF')

      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${title || 'resume'}.pdf`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch {
      alert('Failed to download PDF. Please try again.')
    } finally {
      setDownloading(false)
    }
  }

  async function duplicateResume() {
    if (!user || !resume) return
    setDuplicating(true)
    try {
      const { data, error } = await supabase
        .from('resumes')
        .insert({
          user_id: user.id,
          title: title + ' (Copy)',
          template_id: template,
          content,
        })
        .select()
        .single()

      if (error) throw error
      router.push(`/dashboard/resume/${data.id}/edit`)
    } catch (err) {
      console.error('Failed to duplicate resume:', err)
      alert('Failed to duplicate resume. Please try again.')
    } finally {
      setDuplicating(false)
    }
  }

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-300 border-t-blue-600" />
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-4">
        <button
          onClick={() => router.push('/dashboard')}
          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={duplicateResume}
          disabled={duplicating}
          className="px-3 py-1.5 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
        >
          {duplicating ? (
            <>
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Duplicating...
            </>
          ) : (
            <>
              📋 Duplicate
            </>
          )}
        </button>

        {editingTitle ? (
          <input
            autoFocus
            value={titleInput}
            onChange={(e) => setTitleInput(e.target.value)}
            onBlur={handleTitleSave}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleTitleSave()
            }}
            className="px-2 py-1 border border-blue-400 rounded text-base font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        ) : (
          <h1
            className="text-base font-semibold cursor-pointer transition-colors"
            style={{
              background: title === 'Untitled Resume' ? '#fef9c3' : 'transparent',
              border: title === 'Untitled Resume' ? '1px solid #fbbf24' : '1px solid transparent',
              borderRadius: '4px',
              padding: '2px 8px',
              color: title === 'Untitled Resume' ? '#854d0e' : '#111827',
            }}
            onClick={() => {
              setEditingTitle(true)
              setTitleInput(title)
            }}
          >
            {title}
          </h1>
        )}

        <div className="flex-1" />

        <button
          onClick={downloadPDF}
          disabled={downloading}
          className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {downloading ? (
            <>
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Generating...
            </>
          ) : (
            'Download PDF'
          )}
        </button>

        <select
          value={template}
          onChange={(e) => handleTemplateChange(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {TEMPLATES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>

        <span
          className={`text-sm font-medium min-w-[80px] text-right ${
            saveStatus === 'Saving...'
              ? 'text-gray-400'
              : saveStatus === 'Saved ✓'
                ? 'text-green-600'
                : saveStatus === 'Save failed ✗'
                  ? 'text-red-600'
                  : 'text-transparent'
          }`}
        >
          {saveStatus || '\u00A0'}
        </span>
      </div>

      {/* Editor Panels */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Form */}
        <div className="w-1/2 overflow-y-auto p-6 border-r border-gray-200 bg-white">
          <Section title="Personal Info">
            <TextInput
              label="Full Name"
              value={content.personal.name}
              onChange={(v) => updatePersonal('name', v)}
            />
            <TextInput
              label="Job Title"
              value={content.personal.title}
              onChange={(v) => updatePersonal('title', v)}
            />
            <TextInput
              label="Email"
              type="email"
              value={content.personal.email}
              onChange={(v) => updatePersonal('email', v)}
            />
            <TextInput
              label="Phone"
              value={content.personal.phone}
              onChange={(v) => updatePersonal('phone', v)}
            />
            <TextInput
              label="Location"
              value={content.personal.location}
              onChange={(v) => updatePersonal('location', v)}
            />
            <TextInput
              label="LinkedIn URL"
              value={content.personal.linkedin}
              onChange={(v) => updatePersonal('linkedin', v)}
            />
            <TextInput
              label="Website"
              value={content.personal.website}
              onChange={(v) => updatePersonal('website', v)}
            />
          </Section>

          <Section title="Summary">
            <div className="mb-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Professional Summary
              </label>
              <textarea
                value={content.summary}
                onChange={(e) => updateSummary(e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
              <p className="text-xs text-gray-400 mt-1 text-right">
                {content.summary.length}/500
              </p>
            </div>
          </Section>

          <Section title="Experience">
            {content.experience.map((exp, i) => (
              <div key={i} className="mb-4 p-4 border border-gray-200 rounded-lg relative">
                <button
                  onClick={() => removeExperience(i)}
                  className="absolute top-2 right-2 text-xs text-gray-400 hover:text-red-600 transition-colors"
                >
                  Remove
                </button>
                <TextInput
                  label="Company"
                  value={exp.company}
                  onChange={(v) => updateExperience(i, 'company', v)}
                />
                <TextInput
                  label="Job Title"
                  value={exp.role}
                  onChange={(v) => updateExperience(i, 'role', v)}
                />
                <div className="grid grid-cols-2 gap-3">
                  <TextInput
                    label="Start Date"
                    value={exp.startDate}
                    onChange={(v) => updateExperience(i, 'startDate', v)}
                  />
                  <TextInput
                    label="End Date"
                    value={exp.endDate}
                    onChange={(v) => updateExperience(i, 'endDate', v)}
                  />
                </div>
                <div className="mb-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={exp.description}
                    onChange={(e) => updateExperience(i, 'description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>
              </div>
            ))}
            {content.experience.length < 5 && (
              <button
                onClick={addExperience}
                className="w-full py-2.5 border-2 border-dashed border-gray-300 rounded-lg text-sm font-medium text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-colors"
              >
                + Add Experience
              </button>
            )}
          </Section>

          <Section title="Education">
            {content.education.map((edu, i) => (
              <div key={i} className="mb-4 p-4 border border-gray-200 rounded-lg relative">
                <button
                  onClick={() => removeEducation(i)}
                  className="absolute top-2 right-2 text-xs text-gray-400 hover:text-red-600 transition-colors"
                >
                  Remove
                </button>
                <TextInput
                  label="Institution"
                  value={edu.institution}
                  onChange={(v) => updateEducation(i, 'institution', v)}
                />
                <TextInput
                  label="Degree"
                  value={edu.degree}
                  onChange={(v) => updateEducation(i, 'degree', v)}
                />
                <TextInput
                  label="Field of Study"
                  value={edu.field}
                  onChange={(v) => updateEducation(i, 'field', v)}
                />
                <TextInput
                  label="Graduation Year"
                  value={edu.year}
                  onChange={(v) => updateEducation(i, 'year', v)}
                />
              </div>
            ))}
            {content.education.length < 3 && (
              <button
                onClick={addEducation}
                className="w-full py-2.5 border-2 border-dashed border-gray-300 rounded-lg text-sm font-medium text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-colors"
              >
                + Add Education
              </button>
            )}
          </Section>

          <Section title="Skills">
            <div className="mb-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Add Skill (press Enter)
              </label>
              <input
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addSkill()
                  }
                }}
                placeholder="e.g. JavaScript"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <p className="text-xs text-gray-400 mb-3">{content.skills.length}/20 skills</p>
            <div className="flex flex-wrap gap-2">
              {content.skills.map((skill, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm"
                >
                  {skill}
                  <button
                    onClick={() => removeSkill(i)}
                    className="ml-0.5 text-blue-400 hover:text-red-500 transition-colors"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </Section>
        </div>

        {/* Right Panel - Live Preview */}
        <div className="w-1/2 overflow-y-auto p-6 bg-gray-50">
          <div className="bg-white shadow-lg rounded-lg p-8 min-h-[700px] max-w-[650px] mx-auto">
            {template === 'classic' && <ClassicPreview content={content} />}
            {template === 'modern' && <ModernPreview content={content} />}
            {template === 'minimal' && <MinimalPreview content={content} />}
          </div>
        </div>
      </div>
    </div>
  )
}

function P({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-sm ${className}`}>{children}</p>
}

function EmptyText({ children }: { children: string }) {
  return <span className="text-gray-300">{children || '—'}</span>
}

function ClassicPreview({ content }: { content: ResumeContent }) {
  return (
    <div className="font-sans text-gray-900">
      <div className="text-center border-b-2 border-gray-900 pb-4 mb-6">
        <h1 className="text-2xl font-bold uppercase tracking-wide">
          <EmptyText>{content.personal.name}</EmptyText>
        </h1>
        {content.personal.title && (
          <p className="text-base text-gray-600 mt-1">{content.personal.title}</p>
        )}
        <div className="flex flex-wrap justify-center gap-3 mt-2 text-xs text-gray-500">
          {content.personal.email && <span>{content.personal.email}</span>}
          {content.personal.phone && <span>| {content.personal.phone}</span>}
          {content.personal.location && <span>| {content.personal.location}</span>}
        </div>
        {(content.personal.linkedin || content.personal.website) && (
          <div className="flex justify-center gap-3 mt-1 text-xs text-gray-500">
            {content.personal.linkedin && <span>{content.personal.linkedin}</span>}
            {content.personal.website && <span>| {content.personal.website}</span>}
          </div>
        )}
      </div>

      {content.summary && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">
            Professional Summary
          </h2>
          <p className="text-sm text-gray-700">{content.summary}</p>
        </div>
      )}

      {content.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider border-b border-gray-300 pb-1 mb-3">
            Experience
          </h2>
          {content.experience.map((exp, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between items-baseline">
                <h3 className="text-sm font-semibold">{exp.role || 'Job Title'}</h3>
                <span className="text-xs text-gray-500">
                  {exp.startDate || 'Start'} — {exp.endDate || 'End'}
                </span>
              </div>
              <p className="text-sm text-gray-600">{exp.company}</p>
              {exp.description && (
                <p className="text-sm text-gray-700 mt-1">{exp.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {content.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider border-b border-gray-300 pb-1 mb-3">
            Education
          </h2>
          {content.education.map((edu, i) => (
            <div key={i} className="mb-2">
              <div className="flex justify-between items-baseline">
                <h3 className="text-sm font-semibold">
                  {edu.degree || 'Degree'} in {edu.field || 'Field'}
                </h3>
                <span className="text-xs text-gray-500">{edu.year || 'Year'}</span>
              </div>
              <p className="text-sm text-gray-600">{edu.institution}</p>
            </div>
          ))}
        </div>
      )}

      {content.skills.length > 0 && (
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider border-b border-gray-300 pb-1 mb-3">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {content.skills.map((s, i) => (
              <span key={i} className="text-sm text-gray-700">
                {s}
                {i < content.skills.length - 1 && <span className="text-gray-400 mx-1">•</span>}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function ModernPreview({ content }: { content: ResumeContent }) {
  return (
    <div className="flex font-sans text-gray-900 -m-8 min-h-[700px]">
      <div className="w-52 bg-blue-900 text-white p-6 flex-shrink-0">
        {content.skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider mb-3 text-blue-200">
              Skills
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {content.skills.map((s, i) => (
                <span
                  key={i}
                  className="text-xs bg-blue-800 px-2 py-1 rounded"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {content.education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider mb-3 text-blue-200">
              Education
            </h2>
            {content.education.map((edu, i) => (
              <div key={i} className="mb-3">
                <p className="text-xs font-semibold">
                  {edu.degree || 'Degree'}
                </p>
                <p className="text-xs text-blue-200">{edu.institution || 'Institution'}</p>
                <p className="text-xs text-blue-300">{edu.year || 'Year'}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-auto pt-4 border-t border-blue-700 text-xs text-blue-200 space-y-1">
          {content.personal.email && <p>{content.personal.email}</p>}
          {content.personal.phone && <p>{content.personal.phone}</p>}
          {content.personal.location && <p>{content.personal.location}</p>}
        </div>
      </div>

      <div className="flex-1 p-6 bg-white">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          <EmptyText>{content.personal.name}</EmptyText>
        </h1>
        {content.personal.title && (
          <p className="text-base text-blue-600 font-medium mb-4">{content.personal.title}</p>
        )}

        {content.summary && (
          <div className="mb-6">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-2">
              Summary
            </h2>
            <p className="text-sm text-gray-700">{content.summary}</p>
          </div>
        )}

        {content.experience.length > 0 && (
          <div>
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-3">
              Experience
            </h2>
            {content.experience.map((exp, i) => (
              <div key={i} className="mb-4">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-sm font-semibold text-gray-900">
                    {exp.role || 'Job Title'}
                  </h3>
                  <span className="text-xs text-gray-500">
                    {exp.startDate || 'Start'} — {exp.endDate || 'End'}
                  </span>
                </div>
                <p className="text-sm text-blue-600 font-medium">{exp.company}</p>
                {exp.description && (
                  <p className="text-sm text-gray-600 mt-1">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function MinimalPreview({ content }: { content: ResumeContent }) {
  return (
    <div className="font-serif text-gray-800">
      <div className="mb-8">
        <h1 className="text-3xl font-light text-gray-900 mb-2">
          <EmptyText>{content.personal.name}</EmptyText>
        </h1>
        {content.personal.title && (
          <p className="text-base font-light text-gray-500 mb-3">{content.personal.title}</p>
        )}
        <div className="flex flex-wrap gap-3 text-xs text-gray-400 font-sans">
          {content.personal.email && <span>{content.personal.email}</span>}
          {content.personal.phone && <span>{content.personal.phone}</span>}
          {content.personal.location && <span>{content.personal.location}</span>}
          {content.personal.linkedin && <span>{content.personal.linkedin}</span>}
          {content.personal.website && <span>{content.personal.website}</span>}
        </div>
      </div>

      {content.summary && (
        <div className="mb-8">
          <p className="text-sm font-light leading-relaxed text-gray-600 italic">
            {content.summary}
          </p>
        </div>
      )}

      {content.experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xs font-sans font-medium uppercase tracking-widest text-gray-400 mb-4">
            Experience
          </h2>
          {content.experience.map((exp, i) => (
            <div key={i} className="mb-5">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="text-sm font-medium text-gray-900">
                  {exp.role || 'Job Title'}
                </h3>
                <span className="text-xs text-gray-400 font-sans">
                  {exp.startDate || 'Start'} — {exp.endDate || 'End'}
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-1">{exp.company}</p>
              {exp.description && (
                <p className="text-sm font-light text-gray-600 leading-relaxed">
                  {exp.description}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {content.education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xs font-sans font-medium uppercase tracking-widest text-gray-400 mb-4">
            Education
          </h2>
          {content.education.map((edu, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between items-baseline">
                <h3 className="text-sm font-medium text-gray-900">
                  {edu.institution || 'Institution'}
                </h3>
                <span className="text-xs text-gray-400 font-sans">{edu.year || 'Year'}</span>
              </div>
              <p className="text-sm text-gray-500">
                {edu.degree || 'Degree'} in {edu.field || 'Field'}
              </p>
            </div>
          ))}
        </div>
      )}

      {content.skills.length > 0 && (
        <div>
          <h2 className="text-xs font-sans font-medium uppercase tracking-widest text-gray-400 mb-3">
            Skills
          </h2>
          <p className="text-sm font-light text-gray-600">
            {content.skills.join(' · ')}
          </p>
        </div>
      )}
    </div>
  )
}
