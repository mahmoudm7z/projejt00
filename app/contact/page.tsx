'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import Button from '@/components/ui/button'
import Input from '@/components/ui/input'
import { useLocaleStore } from '@/store/useLocaleStore'

const translations = {
  en: {
    title: 'Get In Touch',
    subtitle: 'Have a question? We would love to hear from you.',
    name: 'Your Name',
    email: 'Your Email',
    subject: 'Subject',
    message: 'Message',
    send: 'Send Message',
    contactInfo: 'Contact Information',
    email_info: 'Email',
    phone: 'Phone',
    address: 'Address'
  },
  ar: {
    title: 'تواصل معنا',
    subtitle: 'هل لديك سؤال؟ نود أن نسمع منك.',
    name: 'اسمك',
    email: 'بريدك الإلكتروني',
    subject: 'الموضوع',
    message: 'الرسالة',
    send: 'إرسال الرسالة',
    contactInfo: 'معلومات الاتصال',
    email_info: 'البريد الإلكتروني',
    phone: 'الهاتف',
    address: 'العنوان'
  }
}

export default function ContactPage() {
  const { locale } = useLocaleStore()
  const t = translations[locale]

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <div className="container py-12">
          <div className="mb-12 max-w-2xl">
            <h1 className="text-4xl font-bold text-slate-950">{t.title}</h1>
            <p className="mt-4 text-lg text-slate-600">{t.subtitle}</p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            <form className="space-y-5">
              <div>
                <label className="text-sm font-medium text-slate-700">{t.name}</label>
                <Input placeholder="John Doe" className="mt-2" required />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">{t.email}</label>
                <Input type="email" placeholder="you@example.com" className="mt-2" required />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">{t.subject}</label>
                <Input placeholder="How can we help?" className="mt-2" required />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">{t.message}</label>
                <textarea
                  placeholder="Your message..."
                  className="mt-2 h-32 w-full rounded-2xl border border-slate-200 p-4 text-sm"
                  required
                ></textarea>
              </div>

              <Button className="w-full">{t.send}</Button>
            </form>

            <div className="space-y-8">
              <div className="section-card">
                <h3 className="text-lg font-semibold text-slate-950">{t.contactInfo}</h3>
                <div className="mt-6 space-y-4">
                  <div>
                    <p className="text-sm font-medium text-slate-600">{t.email_info}</p>
                    <p className="mt-1 text-slate-950">support@pdfai.com</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-600">{t.phone}</p>
                    <p className="mt-1 text-slate-950">+1 (555) 123-4567</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-600">{t.address}</p>
                    <p className="mt-1 text-slate-950">San Francisco, California, USA</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
