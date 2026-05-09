'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/button'
import Input from '@/components/ui/input'
import { useLocaleStore } from '@/store/useLocaleStore'

type Locale = 'en' | 'ar'

type Translations = Record<Locale, {
  title: string
  subtitle: string
  email: string
  password: string
  rememberMe: string
  forgotPassword: string
  signIn: string
  noAccount: string
  signUp: string
  or: string
  google: string
  github: string
}>


const translations = {
  en: {
    title: 'Welcome Back',
    subtitle: 'Sign in to your account',
    email: 'Email Address',
    password: 'Password',
    rememberMe: 'Remember me',
    forgotPassword: 'Forgot password?',
    signIn: 'Sign In',
    noAccount: "Don't have an account?",
    signUp: 'Sign up',
    or: 'Or continue with',
    google: 'Google',
    github: 'GitHub'
  },
  ar: {
    title: 'مرحبًا بعودتك',
    subtitle: 'تسجيل الدخول إلى حسابك',
    email: 'عنوان البريد الإلكتروني',
    password: 'كلمة المرور',
    rememberMe: 'تذكرني',
    forgotPassword: 'هل نسيت كلمة المرور؟',
    signIn: 'تسجيل الدخول',
    noAccount: 'ليس لديك حساب؟',
    signUp: 'إنشاء حساب',
    or: 'أو متابعة مع',
    google: 'جوجل',
    github: 'جيثاب'
  }
}

export default function LoginPage() {
  const { locale } = useLocaleStore()
  const router = useRouter()
  const t = translations[locale]
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    // TODO: API call to login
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
            <label className="text-sm font-medium text-slate-700">{t.email}</label>
            <Input type="email" placeholder="you@example.com" className="mt-2" required />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">{t.password}</label>
            <Input type="password" placeholder="••••••••" className="mt-2" required />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300" />
              <span className="ml-2 text-sm text-slate-600">{t.rememberMe}</span>
            </label>
            <Link href="/forgot-password" className="text-sm font-medium text-brand-600 hover:text-brand-700">
              {t.forgotPassword}
            </Link>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? (locale === 'en' ? 'Signing in...' : 'جاري تسجيل الدخول...') : t.signIn}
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
          {t.noAccount}{' '}
          <Link href="/register" className="font-medium text-brand-600 hover:text-brand-700">
            {t.signUp}
          </Link>
        </p>
      </div>
    </div>
  )
}
