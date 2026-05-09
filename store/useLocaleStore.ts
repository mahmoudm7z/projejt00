import { create } from 'zustand'

interface LocaleState {
  locale: 'en' | 'ar'
  toggleLocale: () => void
}

export const useLocaleStore = create<LocaleState>((set) => ({
  locale: 'en',
  toggleLocale: () => set((state) => ({ locale: state.locale === 'en' ? 'ar' : 'en' }))
}))
