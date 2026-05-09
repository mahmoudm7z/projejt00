'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { useLocaleStore } from '@/store/useLocaleStore'

const translations = {
  en: {
    title: 'Privacy Policy',
    lastUpdated: 'Last updated: May 2024'
  },
  ar: {
    title: 'سياسة الخصوصية',
    lastUpdated: 'آخر تحديث: مايو 2024'
  }
}

export default function PrivacyPage() {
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
                {locale === 'en' ? 'Introduction' : 'المقدمة'}
              </h2>
              <p className="mt-4 text-slate-700">
                {locale === 'en'
                  ? 'At PDFAI, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information.'
                  : 'في PDFAI، نحن ملتزمون بحماية خصوصيتك. توضح سياسة الخصوصية هذه كيف نجمع ونستخدم ونفصح ونحمي معلوماتك.'}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-950">
                {locale === 'en' ? 'Information We Collect' : 'المعلومات التي نجمعها'}
              </h2>
              <p className="mt-4 text-slate-700">
                {locale === 'en'
                  ? 'We collect information you provide directly, such as when you create an account, upload files, or contact us. This may include your name, email address, and usage data.'
                  : 'نجمع المعلومات التي تقدمها مباشرة، مثل عند إنشاء حساب أو تحميل ملفات أو الاتصال بنا. قد يشمل ذلك اسمك وعنوان بريدك الإلكتروني وبيانات الاستخدام.'}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-950">
                {locale === 'en' ? 'How We Use Your Information' : 'كيف نستخدم معلوماتك'}
              </h2>
              <p className="mt-4 text-slate-700">
                {locale === 'en'
                  ? 'We use the information we collect to provide, maintain, and improve our services, process transactions, and communicate with you.'
                  : 'نستخدم المعلومات التي نجمعها لتقديم وصيانة وتحسين خدماتنا ومعالجة المعاملات والتواصل معك.'}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-950">
                {locale === 'en' ? 'Your Privacy Rights' : 'حقوقك في الخصوصية'}
              </h2>
              <p className="mt-4 text-slate-700">
                {locale === 'en'
                  ? 'You have the right to access, update, or delete your personal information. Contact us at privacy@pdfai.com for any requests.'
                  : 'لديك الحق في الوصول إلى معلوماتك الشخصية وتحديثها أو حذفها. اتصل بنا على privacy@pdfai.com لأي طلبات.'}
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
