import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { SUPPORTED_LANGUAGES, LanguageConfig, TranslationSchema, translations } from '../config/translations';

interface LanguageContextType {
  currentLanguage: string;
  languageConfig: LanguageConfig;
  setLanguage: (langCode: string) => void;
  supportedLanguages: LanguageConfig[];
  t: TranslationSchema;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

function detectVisitorLanguage(): string {
  try {
    const saved = localStorage.getItem('youmatters_language');
    if (saved && translations[saved]) {
      return saved;
    }
    const full = (navigator.language || '').toLowerCase();
    if ((full === 'ar-kw' || full.startsWith('ar-kw')) && translations['ar-KW']) {
      return 'ar-KW';
    }
    if (translations[full]) {
      return full;
    }
    const navLang = full.split('-')[0];
    if (translations[navLang]) {
      return navLang;
    }
    return 'en';
  } catch (err) {
    return 'en';
  }
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguageState] = useState<string>('en');

  useEffect(() => {
    const detected = detectVisitorLanguage();
    setCurrentLanguageState(detected);
    const conf = SUPPORTED_LANGUAGES.find((l) => l.code === detected);
    if (conf) {
      document.documentElement.dir = conf.direction || 'ltr';
      document.documentElement.lang = conf.code;
    }
  }, []);

  const setLanguage = useCallback((code: string) => {
    if (translations[code]) {
      setCurrentLanguageState(code);
      localStorage.setItem('youmatters_language', code);
      const conf = SUPPORTED_LANGUAGES.find((l) => l.code === code);
      if (conf) {
        document.documentElement.dir = conf.direction || 'ltr';
        document.documentElement.lang = conf.code;
      }
    }
  }, []);

  const languageConfig = SUPPORTED_LANGUAGES.find((l) => l.code === currentLanguage) || SUPPORTED_LANGUAGES[0];
  const t = translations[currentLanguage] || translations.en;

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        languageConfig,
        setLanguage,
        supportedLanguages: SUPPORTED_LANGUAGES,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
