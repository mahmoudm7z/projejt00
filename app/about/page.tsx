'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { useLocaleStore } from '@/store/useLocaleStore'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const team = {
  en: [
    { name: 'John Doe', role: 'Founder & CEO', image: '👨‍💼' },
    { name: 'Jane Smith', role: 'CTO', image: '👩‍💻' },
    { name: 'Mike Johnson', role: 'Head of Design', image: '🎨' },
    { name: 'Sarah Williams', role: 'Head of Sales', image: '📊' }
  ],
  ar: [
    { name: 'جون دو', role: 'المؤسس والرئيس التنفيذي', image: '👨‍💼' },
    { name: 'جين سميث', role: 'رئيس التكنولوجيا', image: '👩‍💻' },
    { name: 'مايك جونسون', role: 'رئيس التصميم', image: '🎨' },
    { name: 'سارة ويليامز', role: 'رئيسة المبيعات', image: '📊' }
  ]
}

export default function AboutPage() {
  const { locale } = useLocaleStore()
  const teamMembers = team[locale]

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <div className="container py-12">
          <div className="mb-12 max-w-3xl">
            <h1 className="text-4xl font-bold text-slate-950">{locale === 'en' ? 'About PDFAI' : 'حول PDFAI'}</h1>
            <p className="mt-4 text-lg text-slate-600">
              {locale === 'en'
                ? 'We are building the fastest and most intelligent PDF and AI tools platform for modern teams.'
                : 'نحن نبني أسرع وأذكى منصة أدوات PDF و AI للفرق الحديثة.'}
            </p>
          </div>

          <div className="mb-16 grid gap-8 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>{locale === 'en' ? 'Our Mission' : 'مهمتنا'}</CardTitle>
                <CardDescription className="mt-4 text-base">
                  {locale === 'en'
                    ? 'To make PDF processing and AI-powered document workflows accessible, fast, and affordable for everyone.'
                    : 'جعل معالجة PDF وسير عمل المستندات المدعومة بـ AI متاحة وسريعة وميسورة التكلفة للجميع.'}
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{locale === 'en' ? 'Our Vision' : 'رؤيتنا'}</CardTitle>
                <CardDescription className="mt-4 text-base">
                  {locale === 'en'
                    ? 'To become the leading platform for document processing and AI automation globally.'
                    : 'أن نصبح المنصة الرائدة لمعالجة المستندات وأتمتة الذكاء الاصطناعي عالميًا.'}
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          <section className="mb-16">
            <h2 className="mb-8 text-2xl font-bold text-slate-950">{locale === 'en' ? 'Our Team' : 'فريقنا'}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member) => (
                <Card key={member.name}>
                  <CardHeader className="text-center">
                    <div className="text-5xl">{member.image}</div>
                    <CardTitle className="mt-4">{member.name}</CardTitle>
                    <CardDescription>{member.role}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </section>

          <section className="section-card p-12">
            <h2 className="mb-6 text-2xl font-bold text-slate-950">
              {locale === 'en' ? 'Why Choose PDFAI?' : 'لماذا تختار PDFAI؟'}
            </h2>
            <ul className="space-y-4 text-slate-700">
              <li className="flex items-start gap-4">
                <span className="text-2xl">⚡</span>
                <span>
                  {locale === 'en'
                    ? 'Lightning-fast processing with optimized algorithms'
                    : 'معالجة سريعة جدًا مع خوارزميات محسّنة'}
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-2xl">🔒</span>
                <span>
                  {locale === 'en'
                    ? 'Enterprise-grade security and privacy protection'
                    : 'أمان وحماية خصوصية من مستوى المؤسسات'}
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-2xl">🌍</span>
                <span>
                  {locale === 'en'
                    ? 'Full bilingual support for Arabic and English'
                    : 'دعم ثنائي اللغة الكامل للعربية والإنجليزية'}
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-2xl">🤖</span>
                <span>
                  {locale === 'en'
                    ? 'Cutting-edge AI features powered by latest models'
                    : 'ميزات AI متقدمة مدعومة بأحدث النماذج'}
                </span>
              </li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
