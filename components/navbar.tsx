'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Button from '@/components/ui/button'
import LocaleSwitcher from '@/components/locale-switcher'
import { useLocaleStore } from '@/store/useLocaleStore'

const navLinks = {
  en: [
    { label: 'Tools', href: '/tools' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' }
  ],
  ar: [
    { label: 'الأدوات', href: '/tools' },
    { label: 'الأسعار', href: '/pricing' },
    { label: 'المدونة', href: '/blog' },
    { label: 'حول', href: '/about' },
    { label: 'اتصل', href: '/contact' }
  ]
}

export default function Navbar() {
  const { locale, toggleLocale } = useLocaleStore()
  const [isOpen, setIsOpen] = useState(false)
  const links = navLinks[locale]

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-brand-600">
          <span>📄</span>
          <span>PDFAI</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-slate-700 hover:text-brand-600">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <LocaleSwitcher locale={locale} onToggle={toggleLocale} />
          <div className="hidden gap-3 sm:flex">
            <Button variant="outline" size="sm">
              {locale === 'en' ? 'Sign In' : 'تسجيل الدخول'}
            </Button>
            <Button size="sm">{locale === 'en' ? 'Get Started' : 'ابدأ الآن'}</Button>
          </div>
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white/95 p-4 md:hidden">
          <div className="space-y-4">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="block font-medium text-slate-700">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
