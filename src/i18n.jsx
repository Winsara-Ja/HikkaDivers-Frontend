import { createContext, useCallback, useContext, useState } from 'react';
import { translations } from './translations.js';

export const languages = { en: 'English', ru: 'Русский', de: 'Deutsch' };
const Language = createContext(null);
const storageKey = 'hikka-language';

function supported(value) {
  return typeof value === 'string' && Object.hasOwn(languages, value);
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (supported(saved)) return saved;
    } catch {
      // The current tab can still switch languages if storage is unavailable.
    }
    return 'en';
  });

  function changeLanguage(value) {
    if (!supported(value)) return;
    setLanguage(value);
    try { localStorage.setItem(storageKey, value); } catch { /* Storage is optional. */ }
  }

  const t = useCallback((key, values) => {
    const text = translations[key]?.[language] ?? key;
    return values ? text.replace(/\{(\w+)\}/g, (token, name) => values[name] ?? token) : text;
  }, [language]);

  return <Language.Provider value={{ language, changeLanguage, t }}>{children}</Language.Provider>;
}

export function useLanguage() {
  return useContext(Language);
}
