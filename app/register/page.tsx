'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/button'
import Input from '@/components/ui/input'
import { useLocaleStore } from '@/store/useLocaleStore'

const translations = {
  en: {
    title: 'Get Started',
    subtitle: 'Create your PDFAI account',
    username: 'Username',
    email: 'Email Address',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    acceptTerms: 'I agree to the Terms of Service',
    signUp: 'Create Account',
    haveAccount: 'Already have an account?',
    signIn: 'Sign in',
    or: 'Or continue with',
    google: 'Google',
    github: 'GitHub'
  },
  ar: {
    title: 'ابدأ الآن',
    subtitle: 'إنشاء حساب PDFAI',
    username: 'اسم المستخدم',
    email: 'عنوان البريد الإلكتروني',
    password: 'كلمة المرور',
    confirmPassword: 'تأكيد كلمة المرور',
    acceptTerms: 'أوافق على شروط الخدمة',
    signUp: 'إنشاء حساب',
    haveAccount: 'هل لديك حساب بالفعل؟',
    signIn: 'تسجيل الدخول',
    or: 'أو متابعة مع',
    google: 'جوجل',
    github: 'جيثاب'
  }
}

export default function RegisterPage() {
  const { locale } = useLocaleStore()
  const router = useRouter()
  const t = translations[locale]
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    // TODO: API call to register
    setTimeout(() => {
      router.push('/dashboard')
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 px-4">
      <div className="w-full max-w-md section-card p-8">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-slate-950">{t.title}</h1>
          <p className="mt-2 text-sm text-slate-600">{t.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-sm font-medium text-slate-700">{t.username}</label>
            <Input placeholder="john_doe" className="mt-2" required />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">{t.email}</label>
            <Input type="email" placeholder="you@example.com" className="mt-2" required />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">{t.password}</label>
            <Input type="password" placeholder="••••••••" className="mt-2" required />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">{t.confirmPassword}</label>
            <Input type="password" placeholder="••••••••" className="mt-2" required />
          </div>

          <label className="flex items-start">
            <input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300" required />
            <span className="ml-2 text-sm text-slate-600">{t.acceptTerms}</span>
          </label>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? (locale === 'en' ? 'Creating account...' : 'جاري إنشاء الحساب...') : t.signUp}
          </Button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-2 text-slate-600">{t.or}</span>
            </div>
          </div>

          <div className="mt-6 grid gap-3">
            <Button variant="outline">{t.google}</Button>
            <Button variant="outline">{t.github}</Button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-slate-600">
          {t.haveAccount}{' '}
          <Link href="/login" className="font-medium text-brand-600 hover:text-brand-700">
            {t.signIn}
          </Link>
        </p>
      </div>
    </div>
  )
}
