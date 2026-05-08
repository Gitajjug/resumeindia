import { NextRequest, NextResponse } from 'next/server'
import { readFileSync } from 'fs'
import { join } from 'path'
import chromium from '@sparticuz/chromium'
import puppeteer from 'puppeteer-core'
import type { ResumeContent, Experience, Education } from '@/types/index'

function buildClassicExperience(exp: Experience): string {
  return `
    <div class="exp-item">
      <div class="exp-header">
        <span class="role">${exp.role || 'Job Title'}</span>
        <span class="dates">${exp.startDate || 'Start'} \u2014 ${exp.endDate || 'End'}</span>
      </div>
      <div class="company">${exp.company || ''}</div>
      <div class="description">${exp.description || ''}</div>
    </div>
  `
}

function buildModernExperience(exp: Experience): string {
  return `
    <div class="exp-item">
      <div class="exp-header">
        <span class="role">${exp.role || 'Job Title'}</span>
        <span class="dates">${exp.startDate || 'Start'} \u2014 ${exp.endDate || 'End'}</span>
      </div>
      <div class="company">${exp.company || ''}</div>
      <div class="description">${exp.description || ''}</div>
    </div>
  `
}

function buildMinimalExperience(exp: Experience): string {
  return `
    <div class="exp-item">
      <div class="exp-header">
        <span class="role">${exp.role || 'Job Title'}</span>
        <span class="dates">${exp.startDate || 'Start'} \u2014 ${exp.endDate || 'End'}</span>
      </div>
      <div class="company">${exp.company || ''}</div>
      <div class="description">${exp.description || ''}</div>
    </div>
  `
}

function buildClassicEducation(edu: Education): string {
  return `
    <div class="edu-item">
      <div class="edu-header">
        <span class="degree">${edu.degree || 'Degree'} in ${edu.field || 'Field'}</span>
        <span class="year">${edu.year || 'Year'}</span>
      </div>
      <div class="institution">${edu.institution || ''}</div>
    </div>
  `
}

function buildModernEducation(edu: Education): string {
  return `
    <div class="edu-sidebar-item">
      <div class="degree">${edu.degree || 'Degree'}</div>
      <div class="institution">${edu.institution || 'Institution'}</div>
      <div class="year">${edu.year || 'Year'}</div>
    </div>
  `
}

function buildMinimalEducation(edu: Education): string {
  return `
    <div class="edu-item">
      <div class="edu-header">
        <span class="institution">${edu.institution || 'Institution'}</span>
        <span class="year">${edu.year || 'Year'}</span>
      </div>
      <div class="degree-line">${edu.degree || 'Degree'} in ${edu.field || 'Field'}</div>
    </div>
  `
}

function buildSkillsList(skills: string[], templateId: string): string {
  if (templateId === 'modern') {
    return skills.map((s) => `<span class="skill-tag">${s}</span>`).join('')
  }
  if (templateId === 'minimal') {
    return skills.join(' \u00B7 ')
  }
  return skills.map((s) => `<span>${s}</span>`).join('')
}

function buildContactLine(value: string): string {
  return value ? `<span>${value}</span>` : ''
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { content, templateId, isPro }: { content: ResumeContent; templateId: string; isPro: boolean } = body

    const watermarkHTML = isPro ? '' : `
<style>
  body { position: relative; }
  .wm {
    position: fixed;
    top: 0; left: 0;
    width: 210mm;
    height: 297mm;
    z-index: 99999;
  }
  .wm div {
    position: absolute;
    color: rgba(0,0,0,0.12);
    font-size: 24px;
    font-weight: bold;
    font-family: Arial, sans-serif;
    transform: rotate(-45deg);
    white-space: nowrap;
  }
</style>
<div class="wm">
  <div style="top:5%;left:5%">ResumeIndia.com</div>
  <div style="top:5%;left:45%">ResumeIndia.com</div>
  <div style="top:20%;left:25%">ResumeIndia.com</div>
  <div style="top:35%;left:5%">ResumeIndia.com</div>
  <div style="top:35%;left:45%">ResumeIndia.com</div>
  <div style="top:50%;left:25%">ResumeIndia.com</div>
  <div style="top:65%;left:5%">ResumeIndia.com</div>
  <div style="top:65%;left:45%">ResumeIndia.com</div>
  <div style="top:80%;left:25%">ResumeIndia.com</div>
  <div style="top:90%;left:5%">ResumeIndia.com</div>
  <div style="top:90%;left:45%">ResumeIndia.com</div>
</div>
`

    const templatePath = join(process.cwd(), 'lib', 'templates', `${templateId}.html`)
    let html = readFileSync(templatePath, 'utf8')

    const p = content.personal

    html = html.replaceAll('{{FULL_NAME}}', p.name || 'Your Name')
    html = html.replaceAll('{{JOB_TITLE}}', p.title || '')
    html = html.replaceAll('{{EMAIL}}', buildContactLine(p.email))
    html = html.replaceAll('{{PHONE}}', buildContactLine(p.phone))
    html = html.replaceAll('{{LOCATION}}', buildContactLine(p.location))
    html = html.replaceAll('{{LINKEDIN}}', buildContactLine(p.linkedin))
    html = html.replaceAll('{{WEBSITE}}', buildContactLine(p.website))
    html = html.replaceAll('{{SUMMARY}}', content.summary || '')

    const expBuilder = templateId === 'modern'
      ? buildModernExperience
      : templateId === 'minimal'
        ? buildMinimalExperience
        : buildClassicExperience

    const filledExperience = content.experience.filter(
      (exp) => exp.company || exp.role || exp.startDate || exp.endDate || exp.description
    )

    const expItems = filledExperience.map(expBuilder).join('')
    html = html.replace('{{EXPERIENCE_ITEMS}}', expItems || '<p style="color:#999;font-size:9pt;">No experience added yet.</p>')

    const eduBuilder = templateId === 'modern'
      ? buildModernEducation
      : templateId === 'minimal'
        ? buildMinimalEducation
        : buildClassicEducation

    const filledEducation = content.education.filter(
      (edu) => edu.institution || edu.degree || edu.field || edu.year
    )

    const eduItems = filledEducation.map(eduBuilder).join('')
    html = html.replace('{{EDUCATION_ITEMS}}', eduItems || '<p style="color:#999;font-size:9pt;">No education added yet.</p>')

    const skillsHTML = buildSkillsList(content.skills || [], templateId)
    html = html.replace('{{SKILLS_LIST}}', skillsHTML || '<span style="color:#999;">No skills added yet.</span>')

    html = html.replace('</body>', watermarkHTML + '\n</body>')

    const browser = await puppeteer.launch({
      args: chromium.args,
      defaultViewport: chromium.defaultViewport,
      executablePath: await chromium.executablePath(),
      headless: chromium.headless,
    })

    const page = await browser.newPage()
    await page.setContent(html, { waitUntil: 'networkidle2' })
    await new Promise(resolve => setTimeout(resolve, 1000))

    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '0.75in',
        right: '0.75in',
        bottom: '0.75in',
        left: '0.75in'
      }
    }) as unknown as Uint8Array

    await browser.close()

    const pdfBase64 = Buffer.from(pdf).toString('base64')
    const binaryString = atob(pdfBase64)
    const bytes = new Uint8Array(binaryString.length)
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i)
    }

    return new Response(bytes, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="resume.pdf"',
      }
    })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to generate PDF'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
