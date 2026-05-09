import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sign In | PDFAI',
  description: 'Sign in to your PDFAI account'
}

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children
}
