export interface User {
  id: string
  email: string
  full_name: string
  plan: 'free' | 'pro'
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
  resume_count: number
  created_at: string
}

export interface Resume {
  id: string
  user_id: string
  title: string
  template_id: string
  content: ResumeContent
  is_public: boolean
  created_at: string
  updated_at: string
}

export interface ResumeContent {
  personal: {
    name: string
    title: string
    email: string
    phone: string
    location: string
    linkedin: string
    website: string
  }
  summary: string
  experience: Experience[]
  education: Education[]
  skills: string[]
}

export interface Experience {
  company: string
  role: string
  startDate: string
  endDate: string
  description: string
}

export interface Education {
  institution: string
  degree: string
  field: string
  year: string
}

export interface Template {
  id: string
  name: string
  description: string
  is_premium: boolean
  preview_image_url: string
}
