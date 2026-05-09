'use client'

import Link from 'next/link'
import { useLocaleStore } from '@/store/useLocaleStore'
import { Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react'

const footerLinks = {
  en: {
    product: {
      title: 'Product',
      links: [
        { label: 'PDF Tools', href: '/tools/pdf' },
        { label: 'AI Tools', href: '/tools/ai' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'API', href: '/api-docs' }
      ]
    },
    company: {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Blog', href: '/blog' },
        { label: 'Careers', href: '/careers' },
        { label: 'Contact', href: '/contact' }
      ]
    },
    legal: {
      title: 'Legal',
      links: [
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/terms' },
        { label: 'Cookies', href: '/cookies' }
      ]
    }
  },
  ar: {
    product: {
      title: 'المنتج',
      links: [
        { label: 'أدوات PDF', href: '/tools/pdf' },
        { label: 'أدوات AI', href: '/tools/ai' },
        { label: 'الأسعار', href: '/pricing' },
        { label: 'API', href: '/api-docs' }
      ]
    },
    company: {
      title: 'الشركة',
      links: [
        { label: 'حول', href: '/about' },
        { label: 'المدونة', href: '/blog' },
        { label: 'الوظائف', href: '/careers' },
        { label: 'اتصل', href: '/contact' }
      ]
    },
    legal: {
      title: 'قانوني',
      links: [
        { label: 'الخصوصية', href: '/privacy' },
        { label: 'الشروط', href: '/terms' },
        { label: 'الكوكيز', href: '/cookies' }
      ]
    }
  }
}

export default function Footer() {
  const { locale } = useLocaleStore()
  const links = footerLinks[locale]

  return (
    <footer className="border-t border-slate-200/80 bg-slate-950 text-white">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-5">
          <div>
            <div className="mb-6 flex items-center gap-2 text-xl font-bold">
              <span>📄</span>
              <span>PDFAI</span>
            </div>
            <p className="mb-6 text-sm text-slate-400">
              {locale === 'en'
                ? 'The fastest and smartest PDF & AI tools platform.'
                : 'أسرع وأذكى منصة أدوات PDF و AI.'}
            </p>
            <div className="flex gap-4">
              <Github className="h-5 w-5 cursor-pointer hover:text-brand-400" />
              <Linkedin className="h-5 w-5 cursor-pointer hover:text-brand-400" />
              <Twitter className="h-5 w-5 cursor-pointer hover:text-brand-400" />
            </div>
          </div>

          {Object.values(links).map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 font-semibold">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-slate-400 hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="h-5 w-5" />
              <div>
                <p className="text-slate-400">Email</p>
                <p>support@pdfai.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="h-5 w-5" />
              <div>
                <p className="text-slate-400">Phone</p>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="h-5 w-5" />
              <div>
                <p className="text-slate-400">Address</p>
                <p>San Francisco, CA</p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
            <p>&copy; {new Date().getFullYear()} PDFAI. {locale === 'en' ? 'All rights reserved.' : 'جميع الحقوق محفوظة.'}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
