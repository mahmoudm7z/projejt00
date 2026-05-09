import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'PDF & AI Tools | PDFAI',
  description: 'Professional PDF tools and AI features all in one platform.'
}

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return children
}
