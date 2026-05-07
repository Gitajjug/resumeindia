export async function sendWelcomeEmail(to: string, name: string) {
  const { resend } = await import('@/lib/resend')
  return resend.emails.send({
    from: 'ResumeIndia <onboarding@resend.dev>',
    to,
    subject: 'Welcome to ResumeIndia — Your first resume awaits!',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px">
        <div style="background:#4f46e5;padding:20px;border-radius:8px 8px 0 0;text-align:center">
          <h1 style="color:white;margin:0;font-size:24px">Welcome to ResumeIndia</h1>
        </div>
        <div style="background:#f9fafb;padding:30px;border-radius:0 0 8px 8px;border:1px solid #e5e7eb">
          <p style="font-size:16px;color:#374151">Hi ${name},</p>
          <p style="font-size:16px;color:#374151">
            Welcome to ResumeIndia! You're now ready to build a 
            professional resume that gets you noticed.
          </p>
          <div style="background:white;padding:20px;border-radius:8px;border:1px solid #e5e7eb;margin:20px 0">
            <h3 style="color:#1f2937;margin-top:0">What you can do for free:</h3>
            <ul style="color:#374151;line-height:1.8">
              <li>Create up to 3 professional resumes</li>
              <li>Choose from Classic and Modern templates</li>
              <li>Download PDF (with ResumeIndia watermark)</li>
              <li>Auto-save as you type</li>
            </ul>
          </div>
          <div style="text-align:center;margin:30px 0">
            <a href="${process.env.NEXT_PUBLIC_SITE_URL}/dashboard" 
               style="background:#4f46e5;color:white;padding:12px 30px;
                      border-radius:6px;text-decoration:none;font-weight:bold;
                      font-size:16px">
              Build My Resume →
            </a>
          </div>
          <p style="color:#6b7280;font-size:14px;text-align:center">
            The ResumeIndia Team
          </p>
        </div>
      </div>
    `
  })
}
