'use client'

import { useState } from 'react'
import { useUser } from '@/components/AuthProvider'
import { useRouter } from 'next/navigation'

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => { open: () => void }
  }
}

interface RazorpayOptions {
  key: string
  amount: number
  currency: string
  name: string
  description: string
  order_id: string
  handler: (response: {
    razorpay_payment_id: string
    razorpay_order_id: string
    razorpay_signature: string
  }) => void
  prefill: {
    email: string
    name: string
  }
  theme: {
    color: string
  }
}

function loadRazorpayScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Failed to load Razorpay SDK'))
    document.body.appendChild(script)
  })
}

const freeLimitations = [
  'Maximum 3 resumes',
  'Watermarked PDF downloads',
  'Only basic templates',
  'Standard support',
]

const proBenefits = [
  'Unlimited resumes',
  'Watermark-free PDF downloads',
  'All premium templates',
  'Priority support',
]

export default function BillingPage() {
  const { user, plan, loading, refreshUser } = useUser()
  const router = useRouter()
  const [processing, setProcessing] = useState(false)
  const [success, setSuccess] = useState(false)

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-300 border-t-blue-600" />
      </div>
    )
  }

  async function handleSimulatePayment() {
    if (process.env.NODE_ENV !== 'development') return

    setProcessing(true)
    try {
      const verifyRes = await fetch('/api/razorpay/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          simulate: true,
        }),
      })

      const result = await verifyRes.json()

      if (result.success) {
        setSuccess(true)
        await refreshUser()
      } else {
        alert('Simulation failed: ' + result.error)
      }
    } catch {
      alert('Something went wrong during simulation.')
    } finally {
      setProcessing(false)
    }
  }

  async function handleUpgrade() {
    setProcessing(true)
    setSuccess(false)

    try {
      await loadRazorpayScript()

      const res = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user?.id }),
      })

      if (!res.ok) throw new Error('Failed to create order')

      const { orderId, amount, currency, keyId } = await res.json()

      const razorpay = new window.Razorpay({
        key: keyId,
        amount: amount,
        currency: currency,
        name: 'ResumeIndia',
        description: 'Pro Plan — Monthly',
        order_id: orderId,
        handler: async function (response) {
          try {
            const verifyRes = await fetch('/api/razorpay/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                userId: user?.id,
              }),
            })

            const result = await verifyRes.json()

            if (result.success) {
              setSuccess(true)
              await refreshUser()
            } else {
              alert('Payment verification failed. Please contact support.')
            }
          } catch {
            alert('Something went wrong. Please try again.')
          }
        },
        prefill: {
          email: user?.email || '',
          name: user?.user_metadata?.full_name || '',
        },
        theme: { color: '#4F46E5' },
      })

      razorpay.open()
    } catch {
      alert('Failed to initialize payment. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Billing & Plans</h1>
      <p className="text-gray-500 mb-8">Manage your subscription and plan details</p>

      {success && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
          <p className="text-green-800 font-semibold">You are now Pro!</p>
          <p className="text-green-700 text-sm mt-1">Your account has been upgraded. Enjoy all Pro features.</p>
        </div>
      )}

      {plan === 'free' ? (
        <div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-600">
                Free Plan
              </span>
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Current Plan Limitations</h2>
            <ul className="space-y-3">
              {freeLimitations.map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-600">
                  <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl border-2 border-indigo-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Upgrade to Pro</h2>
              <span className="text-2xl font-bold text-indigo-600">₹299<span className="text-sm font-normal text-gray-500">/month</span></span>
            </div>
            <ul className="space-y-3 mb-6">
              {proBenefits.map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-700">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <button
              onClick={handleUpgrade}
              disabled={processing}
              className="w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {processing ? (
                <>
                  <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Processing...
                </>
              ) : (
                'Upgrade Now'
              )}
            </button>

            {process.env.NODE_ENV === 'development' && (
              <button
                onClick={handleSimulatePayment}
                disabled={processing}
                className="w-full mt-3 py-3 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Simulate Payment Success (Dev Only)
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-green-200 p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
            <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 mb-4">
            Pro Plan
          </span>
          <h2 className="text-xl font-bold text-gray-900 mb-2">You are on the Pro plan</h2>
          <p className="text-gray-500 mb-6">Thank you for supporting ResumeIndia</p>
          <ul className="space-y-3 text-left max-w-xs mx-auto">
            {proBenefits.map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
