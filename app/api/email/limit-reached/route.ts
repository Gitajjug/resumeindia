import { sendLimitReachedEmail } from '@/lib/emails/limit-reached'

export async function POST(request: Request) {
  try {
    const { email, name } = await request.json()
    await sendLimitReachedEmail(email, name)
    return Response.json({ success: true })
  } catch (error) {
    console.error('Limit email error:', error)
    return Response.json({ error: 'Failed' }, { status: 500 })
  }
}
