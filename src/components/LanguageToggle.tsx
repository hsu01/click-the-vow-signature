import { useLanguage } from '../context/LanguageContext'
export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage()
  return <div className="language-toggle" role="group" aria-label={t.language}><button type="button" lang="en" aria-label={t.english} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button><span aria-hidden="true">|</span><button type="button" lang="my" aria-label={t.burmese} aria-pressed={language === 'my'} onClick={() => setLanguage('my')}>မြန်မာ</button></div>
}
