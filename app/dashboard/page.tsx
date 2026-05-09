'use client'

import { useLocaleStore } from '@/store/useLocaleStore'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, HardDrive, Clock, Settings } from 'lucide-react'
import Button from '@/components/ui/button'

const stats = {
  en: [
    { icon: FileText, label: 'Total Files', value: '24', color: 'text-blue-600' },
    { icon: HardDrive, label: 'Storage Used', value: '2.4 GB', color: 'text-green-600' },
    { icon: Clock, label: 'Recent Files', value: '5', color: 'text-purple-600' },
    { icon: Settings, label: 'Active Tools', value: '8', color: 'text-orange-600' }
  ],
  ar: [
    { icon: FileText, label: 'إجمالي الملفات', value: '24', color: 'text-blue-600' },
    { icon: HardDrive, label: 'المساحة المستخدمة', value: '2.4 GB', color: 'text-green-600' },
    { icon: Clock, label: 'الملفات الأخيرة', value: '5', color: 'text-purple-600' },
    { icon: Settings, label: 'الأدوات النشطة', value: '8', color: 'text-orange-600' }
  ]
}

export default function DashboardPage() {
  const { locale } = useLocaleStore()
  const currentStats = stats[locale]

  return (
    <div className="container py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-slate-950">{locale === 'en' ? 'Dashboard' : 'لوحة التحكم'}</h1>
        <p className="mt-2 text-slate-600">
          {locale === 'en' ? 'Welcome back! Here is your workspace overview.' : 'مرحبًا بعودتك! إليك نظرة عامة على مساحة عملك.'}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        {currentStats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <p className="mt-4 text-2xl font-bold">{stat.value}</p>
              </CardHeader>
            </Card>
          )
        })}
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2 p-8">
          <CardHeader>
            <CardTitle>{locale === 'en' ? 'Recent Files' : 'الملفات الأخيرة'}</CardTitle>
            <CardDescription>
              {locale === 'en' ? 'Your most recently accessed files.' : 'ملفاتك التي تم الوصول إليها مؤخرًا.'}
            </CardDescription>
          </CardHeader>
          <div className="mt-6 space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between rounded-lg border border-slate-200 p-4">
                <div>
                  <p className="font-medium">document_{i}.pdf</p>
                  <p className="text-sm text-slate-600">2 MB • 2 hours ago</p>
                </div>
                <Button variant="outline" size="sm">
                  {locale === 'en' ? 'View' : 'عرض'}
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-8">
          <CardHeader>
            <CardTitle>{locale === 'en' ? 'Account' : 'الحساب'}</CardTitle>
          </CardHeader>
          <div className="mt-6 space-y-6">
            <div>
              <p className="text-sm font-medium text-slate-600">{locale === 'en' ? 'Plan' : 'الخطة'}</p>
              <p className="mt-2 text-lg font-semibold">Free</p>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600">{locale === 'en' ? 'Storage Limit' : 'حد التخزين'}</p>
              <p className="mt-2 text-lg font-semibold">5 GB</p>
            </div>
            <Button className="w-full">{locale === 'en' ? 'Upgrade' : 'ترقية'}</Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
