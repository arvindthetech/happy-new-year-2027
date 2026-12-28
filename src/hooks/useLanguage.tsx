import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { TRANSLATIONS } from '../i18n/translations'
import type { Translations } from '../i18n/translations'
import type { Language } from '../types/app'
import { trackEvent } from '../utils/analytics'

const STORAGE_KEY = 'wishglow_lang'

function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'hi') return saved
  } catch {
    // Ignore storage access errors in private WebViews
  }
  const navLang = (navigator.language || '').toLowerCase()
  return navLang.startsWith('hi') ? 'hi' : 'en'
}

interface LanguageContextValue {
  lang: Language
  t: Translations
  setLang: (next: Language) => void
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(detectInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage errors
    }
  }, [lang])

  const setLang = useCallback((next: Language) => {
    setLangState(next)
    trackEvent('lang_toggle', { language: next })
  }, [])

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next = prev === 'en' ? 'hi' : 'en'
      trackEvent('lang_toggle', { language: next })
      return next
    })
  }, [])

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      t: TRANSLATIONS[lang],
      setLang,
      toggleLang,
    }),
    [lang, setLang, toggleLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
