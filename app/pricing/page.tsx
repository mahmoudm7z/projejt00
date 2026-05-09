'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import Button from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Check } from 'lucide-react'
import { useLocaleStore } from '@/store/useLocaleStore'

const pricing = {
  en: [
    {
      name: 'Free',
      price: 0,
      description: 'Get started with basic tools',
      features: [
        'Limited conversions',
        '5GB storage',
        'Basic PDF tools',
        'Ads',
        'Email support'
      ],
      cta: 'Get Started'
    },
    {
      name: 'Premium',
      price: 9.99,
      period: 'per month',
      description: 'Perfect for professionals',
      features: [
        'Unlimited conversions',
        'Unlimited storage',
        'All PDF tools',
        'AI features',
        'No ads',
        'Priority support'
      ],
      cta: 'Upgrade Now',
      popular: true
    },
    {
      name: 'Enterprise',
      price: 29.99,
      period: 'per month',
      description: 'For teams and businesses',
      features: [
        'Everything in Premium',
        'API access',
        'Advanced analytics',
        'Custom integration',
        'Dedicated support',
        'Custom workflows'
      ],
      cta: 'Contact Sales'
    }
  ],
  ar: [
    {
      name: 'مجاني',
      price: 0,
      description: 'ابدأ باستخدام الأدوات الأساسية',
      features: [
        'تحويلات محدودة',
        'تخزين 5 GB',
        'أدوات PDF أساسية',
        'إعلانات',
        'دعم البريد الإلكتروني'
      ],
      cta: 'ابدأ الآن'
    },
    {
      name: 'Premium',
      price: 9.99,
      period: 'شهريًا',
      description: 'مثالي للمحترفين',
      features: [
        'تحويلات غير محدودة',
        'تخزين غير محدود',
        'جميع أدوات PDF',
        'ميزات AI',
        'بدون إعلانات',
        'دعم الأولوية'
      ],
      cta: 'ترقية الآن',
      popular: true
    },
    {
      name: 'Enterprise',
      price: 29.99,
      period: 'شهريًا',
      description: 'للفرق والشركات',
      features: [
        'كل شيء في Premium',
        'وصول API',
        'تحليلات متقدمة',
        'تكامل مخصص',
        'دعم مخصص',
        'سير عمل مخصص'
      ],
      cta: 'اتصل بالمبيعات'
    }
  ]
}

export default function PricingPage() {
  const { locale } = useLocaleStore()
  const plans = pricing[locale]

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12">
        <div className="container">
          <div className="mb-16 text-center">
            <h1 className="text-4xl font-bold text-slate-950">{locale === 'en' ? 'Simple, Transparent Pricing' : 'أسعار بسيطة وشفافة'}</h1>
            <p className="mt-4 text-lg text-slate-600">
              {locale === 'en' ? 'Choose the plan that suits your needs' : 'اختر الخطة المناسبة لاحتياجاتك'}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {plans.map((plan) => (
              <Card key={plan.name} className={`flex flex-col ${plan.popular ? 'ring-2 ring-brand-600' : ''}`}>
                <CardHeader>
                  {plan.popular && (
                    <div className="mb-4 inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-600">
                      {locale === 'en' ? 'Most Popular' : 'الأكثر شيوعًا'}
                    </div>
                  )}
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="mt-6">
                    <span className="text-4xl font-bold">${plan.price}</span>
                    {plan.period && <span className="text-slate-600"> {plan.period}</span>}
                  </div>
                </CardHeader>
                <div className="flex-1 border-t border-slate-200 p-6">
                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-slate-200 p-6">
                  <Button className={`w-full ${plan.popular ? '' : 'bg-slate-900'}`}>{plan.cta}</Button>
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
