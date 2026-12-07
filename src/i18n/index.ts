import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { resources } from './translations';

const savedLang = typeof window !== 'undefined' ? localStorage.getItem('ranqnite_lang') : null;

i18n.use(initReactI18next).init({
  resources,
  lng: savedLang || 'es',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
