import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { FileText, Sparkles, ShieldCheck, Cpu } from 'lucide-react'

interface FeatureGridProps {
  locale: 'en' | 'ar'
}

const features = {
  en: [
    {
      icon: FileText,
      title: 'PDF toolkit',
      description: 'Merge, split, compress, convert, and secure documents in one clean interface.'
    },
    {
      icon: Sparkles,
      title: 'AI smart actions',
      description: 'Summarize, translate, redact, and extract text using fast AI pipelines.'
    },
    {
      icon: ShieldCheck,
      title: 'Enterprise grade',
      description: 'SOC2-ready design, encryption at rest, and role-based access control.'
    },
    {
      icon: Cpu,
      title: 'Performance-first',
      description: 'Optimized for speed with modern frontend architecture and instant UX.'
    }
  ],
  ar: [
    {
      icon: FileText,
      title: 'مجموعة PDF كاملة',
      description: 'دمج، تقسيم، ضغط، تحويل، وتأمين المستندات في واجهة واحدة نظيفة.'
    },
    {
      icon: Sparkles,
      title: 'أدوات ذكية بالذكاء الاصطناعي',
      description: 'تلخيص، ترجمة، إزالة حساسية، واستخراج النص باستخدام AI سريع.'
    },
    {
      icon: ShieldCheck,
      title: 'جودة مؤسسية',
      description: 'تصميم جاهز لـ SOC2، تشفير، وتحكم وصول بالدور.'
    },
    {
      icon: Cpu,
      title: 'أداء فائق',
      description: 'مصمم للسرعة مع بنية واجهة حديثة وتجربة فورية.'
    }
  ]
}

export default function FeatureGrid({ locale }: FeatureGridProps) {
  return (
    <section className="mt-16">
      <div className="container">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features[locale].map((feature) => {
            const Icon = feature.icon
            return (
              <Card key={feature.title} className="space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-brand-100 text-brand-600">
                  <Icon className="h-6 w-6" />
                </div>
                <CardHeader>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
