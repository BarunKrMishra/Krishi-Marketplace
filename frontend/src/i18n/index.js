import en from './locales/en';
import hi from './locales/hi';
import pa from './locales/pa';
import ta from './locales/ta';
import te from './locales/te';
import bn from './locales/bn';
import mr from './locales/mr';
import gu from './locales/gu';
import kn from './locales/kn';
import ml from './locales/ml';
import or from './locales/or';
import as from './locales/as';

const translations = {
  en,
  hi,
  pa,
  ta,
  te,
  bn,
  mr,
  gu,
  kn,
  ml,
  or,
  as
};

let currentLanguage = localStorage.getItem('language') || 'en';

// Listeners for language changes
const listeners = new Set();

export const setLanguage = (lang) => {
  currentLanguage = lang;
  localStorage.setItem('language', lang);
  // Notify all listeners
  listeners.forEach(listener => listener(lang));
};

export const getLanguage = () => currentLanguage;

// Subscribe to language changes
export const onLanguageChange = (callback) => {
  listeners.add(callback);
  return () => listeners.delete(callback);
};

export const t = (key, params = {}) => {
  const keys = key.split('.');
  let value = translations[currentLanguage] || translations.en;

  for (const k of keys) {
    value = value?.[k];
    if (!value) {
      // Fallback to English
      value = translations.en;
      for (const k2 of keys) {
        value = value?.[k2];
      }
      break;
    }
  }

  if (typeof value === 'string' && params) {
    return value.replace(/\{\{(\w+)\}\}/g, (match, key) => params[key] || match);
  }

  return value || key;
};

export default {
  setLanguage,
  getLanguage,
  t
};

