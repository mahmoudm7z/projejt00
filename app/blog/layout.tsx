import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog | PDFAI',
  description: 'Tips, tutorials, and insights about PDF processing and AI automation.'
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children
}
