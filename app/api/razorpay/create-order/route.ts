import { NextRequest, NextResponse } from 'next/server'
import { razorpay } from '@/lib/razorpay'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId } = body

    if (!userId) {
      return NextResponse.json({ error: 'userId is required' }, { status: 400 })
    }

    const order = await razorpay.orders.create({
      amount: 29900,
      currency: 'INR',
      receipt: `receipt_${Date.now()}`.slice(0, 40),
      notes: {
        userId,
      },
    })

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    })
  } catch (error: unknown) {
    console.error('Razorpay error:', error)
    return Response.json({ error: String(error) }, { status: 500 })
  }
}
