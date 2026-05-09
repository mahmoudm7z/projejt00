import type { Metadata } from 'next'
import './globals.css'
import { Inter } from 'next/font/google'
import NotificationContainer from '@/components/notification-container'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: 'PDFAI - AI-Powered PDF Tools Platform',
  description: 'منصة PDF و AI سريعة وحديثة مع دعم كامل للعربية والإنجليزية.',
  metadataBase: new URL('https://example.com'),
  keywords: 'PDF tools, AI tools, document processing, file conversion, OCR',
  authors: [{ name: 'PDFAI Team' }],
  openGraph: {
    title: 'PDFAI - AI-Powered PDF Tools Platform',
    description: 'منصة PDF و AI سريعة وحديثة مع دعم كامل للعربية والإنجليزية.',
    type: 'website',
    url: 'https://example.com',
    images: [
      {
        url: 'https://example.com/og-image.png',
        width: 1200,
        height: 630
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PDFAI',
    description: 'AI-Powered PDF Tools Platform'
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body className={inter.className}>
        {children}
        <NotificationContainer />
      </body>
    </html>
  )
}
