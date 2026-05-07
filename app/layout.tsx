import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AuthProvider } from "@/components/AuthProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'ResumeIndia — Free Resume Builder for Indian Job Seekers',
  description: 'Build a professional resume in minutes. Free ATS-friendly templates. Used by thousands of Indian job seekers. Download PDF instantly.',
  keywords: 'resume builder india, free resume maker, cv builder india, resume templates india, ats friendly resume',
  openGraph: {
    title: 'ResumeIndia — Free Resume Builder',
    description: 'Build a professional resume in minutes. Free ATS-friendly templates. Used by thousands of Indian job seekers.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'ResumeIndia',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ResumeIndia — Free Resume Builder',
    description: 'Build a professional resume in minutes. Free ATS-friendly templates.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
