export async function sendLimitReachedEmail(to: string, name: string) {
  const { resend } = await import('@/lib/resend')
  return resend.emails.send({
    from: 'ResumeIndia <onboarding@resend.dev>',
    to,
    subject: "You've maxed out your free resumes — here's how to get more",
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px">
        <div style="background:#f59e0b;padding:20px;border-radius:8px 8px 0 0;text-align:center">
          <h1 style="color:white;margin:0;font-size:24px">You've used all 3 free resumes</h1>
        </div>
        <div style="background:#f9fafb;padding:30px;border-radius:0 0 8px 8px;border:1px solid #e5e7eb">
          <p style="font-size:16px;color:#374151">Hi ${name},</p>
          <p style="font-size:16px;color:#374151">
            You've created 3 resumes on ResumeIndia — that's the 
            free plan limit. Upgrade to Pro to create unlimited resumes.
          </p>
          <div style="background:white;padding:20px;border-radius:8px;
                      border:2px solid #4f46e5;margin:20px 0;text-align:center">
            <h2 style="color:#4f46e5;margin-top:0">ResumeIndia Pro</h2>
            <p style="font-size:28px;font-weight:bold;color:#1f2937">
              ₹299<span style="font-size:16px;color:#6b7280">/month</span>
            </p>
            <ul style="color:#374151;line-height:1.8;text-align:left">
              <li>Unlimited resumes</li>
              <li>Watermark-free PDFs</li>
              <li>All premium templates</li>
            </ul>
          </div>
          <div style="text-align:center;margin:30px 0">
            <a href="${process.env.NEXT_PUBLIC_SITE_URL}/dashboard/billing" 
               style="background:#4f46e5;color:white;padding:12px 30px;
                      border-radius:6px;text-decoration:none;font-weight:bold;
                      font-size:16px">
              Upgrade to Pro — ₹299/month →
            </a>
          </div>
        </div>
      </div>
    `
  })
}
