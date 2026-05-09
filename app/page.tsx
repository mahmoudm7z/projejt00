'use client'

import { motion } from 'framer-motion'
import { Sparkles, FileText, ShieldCheck, Cpu } from 'lucide-react'
import Button from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import LocaleSwitcher from '@/components/locale-switcher'
import FeatureGrid from '@/components/feature-grid'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { useLocaleStore } from '@/store/useLocaleStore'

const translations = {
  en: {
    title: 'Build a smarter PDF & AI platform',
    subtitle: 'A modern SaaS experience for document workflows, AI automation, and multilingual teams.',
    actions: 'Start free trial',
    secondary: 'Explore tools',
    description:
      'Deliver a premium PDF and AI toolkit with blazing-fast performance, clean UX, and full Arabic + English support.',
    quote: 'Designed for agencies, teams, and digital businesses that need fast document automation and secure collaboration.'
  },
  ar: {
    title: 'بني منصة PDF و AI أذكى',
    subtitle: 'تجربة SaaS حديثة لتدفقات العمل، أتمتة الذكاء الاصطناعي، ودعم الفرق متعددة اللغات.',
    actions: 'ابدأ النسخة التجريبية',
    secondary: 'استعرض الأدوات',
    description:
      'قدّم أدوات PDF و AI مميزة بأداء فائق، تجربة مستخدم نظيفة، ودعم كامل للعربية والإنجليزية.',
    quote: 'مصمم للوكالات والفرق والأعمال الرقمية التي تحتاج أتمتة مستندات سريعة وآمنة.'
  }
}

export default function HomePage() {
  const { locale, toggleLocale } = useLocaleStore()
  const t = translations[locale]

  return (
    <main dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen">
      <Navbar />
      <div className="container py-10">
        <section className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">
                {locale === 'en' ? 'All-in-one platform' : 'منصة متكاملة'}
              </p>
              <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                {t.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
                {t.subtitle}
              </p>
            </motion.div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg">{t.actions}</Button>
              <Button variant="outline" size="lg">
                {t.secondary}
              </Button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.12 }}
            className="section-card"
          >
            <div className="mb-6 flex flex-col gap-4">
              <div className="rounded-3xl bg-brand-50 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">
                      {locale === 'en' ? 'Live demo' : 'عرض مباشر'}
                    </p>
                    <p className="text-2xl font-semibold text-slate-950">PDF AI Hub</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white text-brand-600 shadow-sm">
                    <Sparkles className="h-6 w-6" />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">PDF Compressor</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">23% smaller file size in seconds</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-slate-200/80 bg-white p-5">
                    <div className="flex items-center gap-3 text-slate-900">
                      <FileText className="h-5 w-5 text-brand-600" />
                      <p className="font-semibold">PDF Tools</p>
                    </div>
                    <p className="mt-3 text-sm text-slate-600">{locale === 'en' ? 'Merge, split, convert, sign.' : 'دمج، تقسيم، تحويل، توقيع.'}</p>
                  </div>
                  <div className="rounded-3xl border border-slate-200/80 bg-white p-5">
                    <div className="flex items-center gap-3 text-slate-900">
                      <Cpu className="h-5 w-5 text-brand-600" />
                      <p className="font-semibold">AI Workflows</p>
                    </div>
                    <p className="mt-3 text-sm text-slate-600">{locale === 'en' ? 'Summarize, translate, redact, extract.' : 'تلخيص، ترجمة، إزالة حساسية، استخراج.'}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6">
              <div className="flex items-center justify-between text-slate-700">
                <p className="font-medium">{locale === 'en' ? 'Security & scale' : 'الأمان والسعة'}</p>
                <ShieldCheck className="h-5 w-5 text-brand-600" />
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">{t.description}</p>
            </div>
          </motion.div>
        </section>

        <FeatureGrid locale={locale} />

        <section className="mt-16 rounded-[32px] border border-slate-200/80 bg-white/95 p-8 shadow-soft backdrop-blur-xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">
                {locale === 'en' ? 'Enterprise-ready' : 'جاهز للمؤسسات'}
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-950 sm:text-4xl">
                {locale === 'en' ? 'Your PDF & AI studio in one platform' : 'استوديو PDF و AI في منصة واحدة'}
              </h2>
            </div>
            <p className="text-base leading-8 text-slate-700">{t.quote}</p>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
