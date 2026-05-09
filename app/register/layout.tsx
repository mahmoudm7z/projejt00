import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sign Up | PDFAI',
  description: 'Create a new PDFAI account'
}

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children
}
