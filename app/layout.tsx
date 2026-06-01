import type { Metadata } from 'next'
import '../styles/globals.css'
export const metadata: Metadata = {
  title: 'NillaFlow Studio™ — AI Productivity & Digital Income Tools',
  description: 'AI-powered content creation, webinar funnels, digital products, and automation workflows for nurses and entrepreneurs building digital income.',
  openGraph: { title: 'NillaFlow Studio™', description: 'AI Tools for Digital Income', url: 'https://creatorflowstudio.app', type: 'website' },
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}
