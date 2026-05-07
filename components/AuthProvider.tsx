'use client'

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react'
import type { User as AuthUser } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'

interface AuthContextValue {
  user: AuthUser | null
  plan: 'free' | 'pro' | null
  loading: boolean
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  plan: null,
  loading: true,
  refreshUser: async () => {},
})

export function useUser() {
  return useContext(AuthContext)
}

async function fetchUserPlan(userId: string): Promise<'free' | 'pro'> {
  const { data, error } = await supabase
    .from('users')
    .select('plan')
    .eq('id', userId)
    .single()

  if (error || !data) return 'free'
  return data.plan as 'free' | 'pro'
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [plan, setPlan] = useState<'free' | 'pro' | null>(null)
  const [loading, setLoading] = useState(true)

  const refreshUser = useCallback(async () => {
    if (!user) return
    const userPlan = await fetchUserPlan(user.id)
    setPlan(userPlan)
  }, [user])

  useEffect(() => {
    let mounted = true

    async function init() {
      try {
        const { data: { session } } = await supabase.auth.getSession()

        if (!mounted) return

        if (session?.user) {
          setUser(session.user)
          const userPlan = await fetchUserPlan(session.user.id)
          if (mounted) {
            setPlan(userPlan)
          }
        }
      } catch (err) {
        console.error('Auth init error:', err)
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    init()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return

      if (session?.user) {
        setUser(session.user)
        const userPlan = await fetchUserPlan(session.user.id)
        if (mounted) {
          setPlan(userPlan)
        }
      } else {
        setUser(null)
        setPlan(null)
      }
      if (mounted) {
        setLoading(false)
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  return (
    <AuthContext.Provider value={{ user, plan, loading, refreshUser }}>
      {children}
    </AuthContext.Provider>
  )
}
