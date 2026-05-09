import Button from '@/components/ui/button'

interface LocaleSwitcherProps {
  locale: 'en' | 'ar'
  onToggle: () => void
}

export default function LocaleSwitcher({ locale, onToggle }: LocaleSwitcherProps) {
  return (
    <Button variant="outline" size="sm" onClick={onToggle} className="w-full sm:w-auto">
      {locale === 'en' ? 'العربية' : 'English'}
    </Button>
  )
}
