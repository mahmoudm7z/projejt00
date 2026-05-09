'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { useLocaleStore } from '@/store/useLocaleStore'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Button from '@/components/ui/button'
import { FileText, Sparkles } from 'lucide-react'
import Link from 'next/link'

const pdfTools = {
  en: [
    { id: 'pdf-to-word', name: 'PDF to Word', description: 'Convert PDF to editable Word documents', icon: FileText },
    { id: 'word-to-pdf', name: 'Word to PDF', description: 'Convert Word files to PDF format', icon: FileText },
    { id: 'merge-pdf', name: 'Merge PDF', description: 'Combine multiple PDFs into one', icon: FileText },
    { id: 'split-pdf', name: 'Split PDF', description: 'Extract pages from PDF', icon: FileText },
    { id: 'compress-pdf', name: 'Compress PDF', description: 'Reduce PDF file size', icon: FileText },
    { id: 'pdf-to-jpg', name: 'PDF to JPG', description: 'Convert PDF pages to images', icon: FileText }
  ],
  ar: [
    { id: 'pdf-to-word', name: 'PDF إلى Word', description: 'تحويل PDF إلى مستندات Word قابلة للتحرير', icon: FileText },
    { id: 'word-to-pdf', name: 'Word إلى PDF', description: 'تحويل ملفات Word إلى صيغة PDF', icon: FileText },
    { id: 'merge-pdf', name: 'دمج PDF', description: 'دمج عدة ملفات PDF في واحدة', icon: FileText },
    { id: 'split-pdf', name: 'تقسيم PDF', description: 'استخراج صفحات من PDF', icon: FileText },
    { id: 'compress-pdf', name: 'ضغط PDF', description: 'تقليل حجم ملف PDF', icon: FileText },
    { id: 'pdf-to-jpg', name: 'PDF إلى JPG', description: 'تحويل صفحات PDF إلى صور', icon: FileText }
  ]
}

const aiTools = {
  en: [
    { id: 'pdf-summarizer', name: 'PDF Summarizer', description: 'Summarize PDF content with AI', icon: Sparkles },
    { id: 'chat-pdf', name: 'Chat with PDF', description: 'Ask questions about PDF content', icon: Sparkles },
    { id: 'ai-translator', name: 'AI Translator', description: 'Translate text with advanced AI', icon: Sparkles },
    { id: 'cv-generator', name: 'CV Generator', description: 'Generate professional CV', icon: Sparkles },
    { id: 'background-remover', name: 'Background Remover', description: 'Remove image background instantly', icon: Sparkles },
    { id: 'image-enhancer', name: 'Image Enhancer', description: 'Enhance image quality with AI', icon: Sparkles }
  ],
  ar: [
    { id: 'pdf-summarizer', name: 'تلخيص PDF', description: 'تلخيص محتوى PDF باستخدام AI', icon: Sparkles },
    { id: 'chat-pdf', name: 'محادثة مع PDF', description: 'اطرح أسئلة حول محتوى PDF', icon: Sparkles },
    { id: 'ai-translator', name: 'مترجم AI', description: 'ترجمة النصوص باستخدام AI متقدم', icon: Sparkles },
    { id: 'cv-generator', name: 'منشئ السيرة الذاتية', description: 'إنشاء سيرة ذاتية احترافية', icon: Sparkles },
    { id: 'background-remover', name: 'إزالة الخلفية', description: 'إزالة خلفية الصورة فورًا', icon: Sparkles },
    { id: 'image-enhancer', name: 'محسّن الصور', description: 'تحسين جودة الصور باستخدام AI', icon: Sparkles }
  ]
}

export default function ToolsPage() {
  const { locale } = useLocaleStore()
  const pdfList = pdfTools[locale]
  const aiList = aiTools[locale]

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <div className="container py-12">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-slate-950">{locale === 'en' ? 'Tools' : 'الأدوات'}</h1>
            <p className="mt-2 text-lg text-slate-600">
              {locale === 'en' ? 'Choose from our suite of PDF and AI tools' : 'اختر من مجموعتنا الشاملة من أدوات PDF و AI'}
            </p>
          </div>

          <section className="mb-16">
            <h2 className="mb-8 text-2xl font-bold text-slate-950">{locale === 'en' ? 'PDF Tools' : 'أدوات PDF'}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {pdfList.map((tool) => {
                const Icon = tool.icon
                return (
                  <Card key={tool.id} className="flex flex-col">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-100 text-brand-600">
                          <Icon className="h-6 w-6" />
                        </div>
                      </div>
                      <CardTitle className="mt-4">{tool.name}</CardTitle>
                      <CardDescription>{tool.description}</CardDescription>
                    </CardHeader>
                    <div className="mt-auto p-6 pt-0">
                      <Button className="w-full">{locale === 'en' ? 'Try Now' : 'جرب الآن'}</Button>
                    </div>
                  </Card>
                )
              })}
            </div>
          </section>

          <section>
            <h2 className="mb-8 text-2xl font-bold text-slate-950">{locale === 'en' ? 'AI Tools' : 'أدوات AI'}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {aiList.map((tool) => {
                const Icon = tool.icon
                return (
                  <Card key={tool.id} className="flex flex-col">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                          <Icon className="h-6 w-6" />
                        </div>
                      </div>
                      <CardTitle className="mt-4">{tool.name}</CardTitle>
                      <CardDescription>{tool.description}</CardDescription>
                    </CardHeader>
                    <div className="mt-auto p-6 pt-0">
                      <Button className="w-full">{locale === 'en' ? 'Try Now' : 'جرب الآن'}</Button>
                    </div>
                  </Card>
                )
              })}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
