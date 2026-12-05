import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import es from './locales/es.json'

const STORAGE_KEY = 'nexpost.lang'
const SUPPORTED_LANGUAGES = ['en', 'es']

const stored = localStorage.getItem(STORAGE_KEY)
const initialLanguage = SUPPORTED_LANGUAGES.includes(stored) ? stored : 'en'

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    es: { translation: es },
  },
  lng: initialLanguage,
  fallbackLng: 'en',
  supportedLngs: SUPPORTED_LANGUAGES,
  interpolation: { escapeValue: false },
})

const applyLanguage = (language) => {
  document.documentElement.lang = language
}

applyLanguage(initialLanguage)

i18n.on('languageChanged', (language) => {
  localStorage.setItem(STORAGE_KEY, language)
  applyLanguage(language)
})

export default i18n
