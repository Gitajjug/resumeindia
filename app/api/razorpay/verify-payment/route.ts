import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import { createClient } from '@supabase/supabase-js'
import { sendUpgradeEmail } from '@/lib/emails/upgrade'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, userId, simulate } = body

    if (simulate && process.env.NODE_ENV === 'development') {
      const { error } = await supabaseAdmin
        .from('users')
        .update({ plan: 'pro' })
        .eq('id', userId)

      if (error) {
        return NextResponse.json(
          { success: false, error: error.message },
          { status: 500 }
        )
      }

      const { data: userData } = await supabaseAdmin
        .from('users')
        .select('email, full_name')
        .eq('id', userId)
        .single()

      if (userData) {
        try {
          await sendUpgradeEmail(userData.email, userData.full_name || 'there')
        } catch (e) {
          console.error('Upgrade email failed:', e)
        }
      }

      return NextResponse.json({ success: true })
    }

    const generatedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
      .update(razorpay_order_id + '|' + razorpay_payment_id)
      .digest('hex')

    if (generatedSignature !== razorpay_signature) {
      return NextResponse.json(
        { success: false, error: 'Invalid signature' },
        { status: 400 }
      )
    }

    const { error } = await supabaseAdmin
      .from('users')
      .update({ plan: 'pro' })
      .eq('id', userId)

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      )
    }

    const { data: userData } = await supabaseAdmin
      .from('users')
      .select('email, full_name')
      .eq('id', userId)
      .single()

    if (userData) {
      try {
        await sendUpgradeEmail(userData.email, userData.full_name || 'there')
      } catch (e) {
        console.error('Upgrade email failed:', e)
      }
    }

    return NextResponse.json({ success: true })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Verification failed'
    return NextResponse.json({ success: false, error: message }, { status: 500 })
  }
}
