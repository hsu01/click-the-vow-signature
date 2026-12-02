import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { Language, Localized } from '../types/wedding'
import { useInvitation } from './InvitationContext'
import { en } from '../i18n/en'
import { my } from '../i18n/my'
import type { Messages } from '../i18n/en'
interface Value { language: Language; setLanguage: (value: Language) => void; t: Messages; localize: (value: Localized) => string }
const Context = createContext<Value | null>(null)
export const languageKey = 'ctv-signature-language'
export function LanguageProvider({ children, initialLanguage }: { children: ReactNode; initialLanguage?: Language }) {
  const { site } = useInvitation()
  const [language, setLanguage] = useState<Language>(() => {
    if (initialLanguage) return initialLanguage
    try { const saved = localStorage.getItem(languageKey); if (saved === 'en' || saved === 'my') return saved } catch { /* Storage can be unavailable in private browsers. */ }
    return site.defaultLanguage
  })
  useEffect(() => {
    document.documentElement.lang = language
    try { localStorage.setItem(languageKey, language) } catch { /* Language switching still works without storage. */ }
  }, [language])
  return <Context.Provider value={{ language, setLanguage, t: language === 'my' ? my : en, localize: value => value[language] || value.en }}>{children}</Context.Provider>
}
export function useLanguage() { const value = useContext(Context); if (!value) throw new Error('Language provider is missing'); return value }
