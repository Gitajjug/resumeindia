import { sendWelcomeEmail } from '@/lib/emails/welcome'

export async function POST(request: Request) {
  try {
    const { email, name } = await request.json()
    await sendWelcomeEmail(email, name)
    return Response.json({ success: true })
  } catch (error) {
    console.error('Welcome email error:', error)
    return Response.json({ error: 'Failed to send email' }, { status: 500 })
  }
}
