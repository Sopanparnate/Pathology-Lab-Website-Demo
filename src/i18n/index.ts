import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en.json';
import hi from '../locales/hi.json';
import mr from '../locales/mr.json';

export type SupportedLang = 'en' | 'hi' | 'mr';

export const LANG_STORAGE_KEY = 'aurelia_lang_v1';

export const LOCALE_MAP: Record<SupportedLang, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  mr: 'mr-IN',
};

function getInitialLang(): SupportedLang {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'hi' || saved === 'mr' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

const initialLang = getInitialLang();

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hi: { translation: hi },
    mr: { translation: mr },
  },
  lng: initialLang,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

if (typeof document !== 'undefined') {
  document.documentElement.lang = LOCALE_MAP[initialLang];
}

i18n.on('languageChanged', (lng) => {
  const safe: SupportedLang = lng === 'hi' || lng === 'mr' ? lng : 'en';
  try {
    localStorage.setItem(LANG_STORAGE_KEY, safe);
  } catch {
    // ignore
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = LOCALE_MAP[safe];
  }
});

export default i18n;
