import { createContext, useContext, useEffect, useState } from 'react'
import kk from './locales/kk.json'
import ru from './locales/ru.json'
import en from './locales/en.json'

export const LANGS = { kk: 'Қазақша', ru: 'Русский', en: 'English' }
const dict = { kk, ru, en }

// localStorage can throw in private mode or when storage is disabled
function readSaved() {
  try {
    return localStorage.getItem('lang')
  } catch {
    return null
  }
}

function detectLang() {
  const saved = readSaved()
  if (Object.hasOwn(LANGS, saved)) return saved
  for (const l of navigator.languages || [navigator.language]) {
    const code = l.slice(0, 2).toLowerCase()
    if (code === 'kk' || code === 'kz') return 'kk'
    if (code === 'ru') return 'ru'
    if (code === 'en') return 'en'
  }
  return 'en'
}

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(detectLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Only a language the visitor clicked is remembered, not the auto-detected one (FR-05)
  function chooseLang(code) {
    setLang(code)
    try {
      localStorage.setItem('lang', code)
    } catch {
      // language still works for this visit, it is just not remembered
    }
  }

  const t = (key) => key.split('.').reduce((obj, k) => obj?.[k], dict[lang]) ?? key

  return <I18nContext.Provider value={{ lang, setLang: chooseLang, t }}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}
