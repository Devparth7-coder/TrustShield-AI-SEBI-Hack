import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const space = Space_Grotesk({ subsets: ['latin'], variable: '--font-space' })

export const metadata: Metadata = {
  title: 'TrustShield AI — Protecting Investors from AI-Generated Financial Fraud',
  description: 'AI cybersecurity and fintech trust platform detecting phishing, deepfakes, voice scams, fake investment websites and fraudulent communications in real time.',
  keywords: ['AI security', 'financial fraud', 'deepfake detection', 'phishing detection', 'investor protection'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} ${space.variable} bg-bg text-white antialiased`}>{children}</body>
    </html>
  )
}
