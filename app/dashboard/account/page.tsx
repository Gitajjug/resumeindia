'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useUser } from '@/components/AuthProvider'
import { supabase } from '@/lib/supabase'

export default function AccountPage() {
  const { user } = useUser()
  const router = useRouter()

  const [fullName, setFullName] = useState(user?.user_metadata?.full_name || '')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [saveStatus, setSaveStatus] = useState('')
  const [passwordStatus, setPasswordStatus] = useState('')

  async function saveProfile() {
    if (!user) return
    setSaveStatus('Saving...')

    const { error } = await supabase
      .from('users')
      .update({ full_name: fullName })
      .eq('id', user.id)

    if (error) {
      setSaveStatus('Save failed ✗')
      setTimeout(() => setSaveStatus(''), 3000)
    } else {
      setSaveStatus('Saved!')
      setTimeout(() => setSaveStatus(''), 3000)
    }
  }

  async function updatePassword() {
    if (newPassword.length < 8) {
      setPasswordStatus('Password must be at least 8 characters')
      return
    }

    if (newPassword !== confirmPassword) {
      setPasswordStatus('New passwords do not match')
      return
    }

    setPasswordStatus('Updating...')

    const { error } = await supabase.auth.updateUser({ password: newPassword })

    if (error) {
      setPasswordStatus('Update failed ✗')
      setTimeout(() => setPasswordStatus(''), 3000)
    } else {
      setPasswordStatus('Password updated!')
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      setTimeout(() => setPasswordStatus(''), 3000)
    }
  }

  async function deleteAccount() {
    const confirmation = prompt('Are you sure? Type DELETE to confirm')
    if (confirmation !== 'DELETE') return

    const response = await fetch('/api/account/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user?.id })
    })

    if (response.ok) {
      await supabase.auth.signOut()
      router.push('/auth/signup?message=Account deleted successfully.')
    } else {
      alert('Failed to delete account. Please contact support.')
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Account Settings</h1>

      {/* Profile Settings */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Profile Settings</h2>
        <div className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50 text-gray-500 cursor-not-allowed"
            />
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={saveProfile}
              className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Save Changes
            </button>
            {saveStatus && (
              <span className={`text-sm font-medium ${saveStatus.includes('✗') ? 'text-red-600' : 'text-green-600'}`}>
                {saveStatus}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Change Password */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Change Password</h2>
        <div className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">New Password (min 8 characters)</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={updatePassword}
              className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Update Password
            </button>
            {passwordStatus && (
              <span className={`text-sm font-medium ${passwordStatus.includes('✗') ? 'text-red-600' : passwordStatus.includes('updated') ? 'text-green-600' : 'text-gray-600'}`}>
                {passwordStatus}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Danger Zone */}
      <section>
        <h2 className="text-xl font-semibold text-red-600 mb-4">Danger Zone</h2>
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <p className="text-sm text-red-700 mb-4">
            Deleting your account is permanent and cannot be undone. All your resumes will be deleted.
          </p>
          <button
            onClick={deleteAccount}
            className="px-5 py-2 border-2 border-red-300 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors"
          >
            Delete Account
          </button>
        </div>
      </section>
    </div>
  )
}
