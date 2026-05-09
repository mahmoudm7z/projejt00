'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useLocaleStore } from '@/store/useLocaleStore'

const articles = {
  en: [
    {
      id: 1,
      title: 'The Ultimate Guide to PDF Compression',
      description: 'Learn the best practices for reducing PDF file sizes without losing quality.',
      author: 'John Smith',
      date: 'May 1, 2024',
      category: 'Tutorials',
      image: '📄'
    },
    {
      id: 2,
      title: 'How to Use AI for Document Analysis',
      description: 'Discover how to leverage AI to extract insights from your documents.',
      author: 'Jane Doe',
      date: 'May 3, 2024',
      category: 'AI Tools',
      image: '🤖'
    },
    {
      id: 3,
      title: '10 Time-Saving PDF Hacks for Professionals',
      description: 'Productivity tips to streamline your document workflows.',
      author: 'Mike Johnson',
      date: 'May 5, 2024',
      category: 'Tips',
      image: '⚡'
    },
    {
      id: 4,
      title: 'Security Best Practices for Sensitive Documents',
      description: 'How to protect and encrypt your confidential PDF files.',
      author: 'Sarah Williams',
      date: 'May 7, 2024',
      category: 'Security',
      image: '🔒'
    }
  ],
  ar: [
    {
      id: 1,
      title: 'دليل شامل لضغط ملفات PDF',
      description: 'تعلم أفضل الممارسات لتقليل حجم ملفات PDF دون فقدان الجودة.',
      author: 'جون سميث',
      date: '1 مايو 2024',
      category: 'دروس',
      image: '📄'
    },
    {
      id: 2,
      title: 'كيفية استخدام الذكاء الاصطناعي لتحليل المستندات',
      description: 'اكتشف كيفية الاستفادة من الذكاء الاصطناعي لاستخراج الرؤى من مستنداتك.',
      author: 'جين دو',
      date: '3 مايو 2024',
      category: 'أدوات AI',
      image: '🤖'
    },
    {
      id: 3,
      title: '10 حيل توفير وقت PDF للمحترفين',
      description: 'نصائح الإنتاجية لتبسيط سير عمل المستندات الخاص بك.',
      author: 'مايك جونسون',
      date: '5 مايو 2024',
      category: 'نصائح',
      image: '⚡'
    },
    {
      id: 4,
      title: 'أفضل الممارسات الأمنية للمستندات الحساسة',
      description: 'كيفية حماية وتشفير ملفات PDF السرية الخاصة بك.',
      author: 'سارة ويليامز',
      date: '7 مايو 2024',
      category: 'أمان',
      image: '🔒'
    }
  ]
}

export default function BlogPage() {
  const { locale } = useLocaleStore()
  const blogArticles = articles[locale]

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <div className="container py-12">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-slate-950">{locale === 'en' ? 'Blog' : 'المدونة'}</h1>
            <p className="mt-4 text-lg text-slate-600">
              {locale === 'en'
                ? 'Tips, tutorials, and insights about PDF and AI tools'
                : 'نصائح ودروس ورؤى حول أدوات PDF والذكاء الاصطناعي'}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {blogArticles.map((article) => (
              <Card key={article.id} className="flex cursor-pointer flex-col hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mb-4 text-5xl">{article.image}</div>
                  <div className="mb-3 inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-600 w-fit">
                    {article.category}
                  </div>
                  <CardTitle>{article.title}</CardTitle>
                  <CardDescription className="mt-2 line-clamp-2">{article.description}</CardDescription>
                </CardHeader>
                <div className="mt-auto border-t border-slate-200 p-6 pt-0">
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <p>{article.author}</p>
                    <p>{article.date}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
