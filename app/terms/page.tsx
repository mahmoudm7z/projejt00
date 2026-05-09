'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { useLocaleStore } from '@/store/useLocaleStore'

const translations = {
  en: {
    title: 'Terms of Service',
    lastUpdated: 'Last updated: May 2024'
  },
  ar: {
    title: 'شروط الخدمة',
    lastUpdated: 'آخر تحديث: مايو 2024'
  }
}

export default function TermsPage() {
  const { locale } = useLocaleStore()
  const t = translations[locale]

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <div className="container py-12 max-w-3xl">
          <h1 className="text-4xl font-bold text-slate-950">{t.title}</h1>
          <p className="mt-2 text-sm text-slate-600">{t.lastUpdated}</p>

          <div className="mt-8 space-y-8 prose prose-slate max-w-none">
            <section>
              <h2 className="text-2xl font-bold text-slate-950">
                {locale === 'en' ? 'Agreement to Terms' : 'الموافقة على الشروط'}
              </h2>
              <p className="mt-4 text-slate-700">
                {locale === 'en'
                  ? 'By accessing and using PDFAI, you accept and agree to be bound by the terms and provision of this agreement.'
                  : 'بالوصول واستخدام PDFAI، فإنك توافق على شروط وأحكام هذا الاتفاق وتوافق عليها.'}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-950">
                {locale === 'en' ? 'Use License' : 'ترخيص الاستخدام'}
              </h2>
              <p className="mt-4 text-slate-700">
                {locale === 'en'
                  ? 'Permission is granted to temporarily download one copy of the materials (information or software) on PDFAI for personal, non-commercial transitory viewing only.'
                  : 'يتم منح الإذن بتنزيل نسخة مؤقتة واحدة من المواد على PDFAI لأغراض العرض الشخصي والعابر فقط.'}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-950">
                {locale === 'en' ? 'Disclaimer' : 'تنصل'}
              </h2>
              <p className="mt-4 text-slate-700">
                {locale === 'en'
                  ? 'The materials on PDFAI are provided "as is". PDFAI makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties.'
                  : 'المواد على PDFAI توفر "كما هي". لا تقدم PDFAI أي ضمانات، صريحة أو ضمنية.'}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-950">
                {locale === 'en' ? 'Limitations' : 'القيود'}
              </h2>
              <p className="mt-4 text-slate-700">
                {locale === 'en'
                  ? 'In no event shall PDFAI or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption).'
                  : 'لا تكون PDFAI أو موردوها مسؤولين عن أي أضرار.'}
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
