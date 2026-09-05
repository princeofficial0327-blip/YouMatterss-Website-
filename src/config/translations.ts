// Centralized Translations for YOUMATTERS
// 100% Customer-Facing Internationalization System across all 8 supported languages
// Note: Brand signatures "YOUMATTERS", "WHERE LUXURY MEETS PERFORMANCE", and "FEARLESS VISION DELIVERED"
// are preserved brand assets.

import { TranslationSchema, LanguageConfig } from './i18n/types';
import { en } from './i18n/en';
import { hi } from './i18n/hi';
import { es } from './i18n/es';
import { fr } from './i18n/fr';
import { de } from './i18n/de';
import { ar } from './i18n/ar';
import { zh } from './i18n/zh';
import { ja } from './i18n/ja';

export type { TranslationSchema, LanguageConfig };

export const SUPPORTED_LANGUAGES: LanguageConfig[] = [
  { code: 'en', name: 'English', nativeName: 'English', direction: 'ltr' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', direction: 'ltr' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', direction: 'ltr' },
  { code: 'fr', name: 'French', nativeName: 'Français', direction: 'ltr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', direction: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', direction: 'rtl' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', direction: 'ltr' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', direction: 'ltr' },
];

export const translations: Record<string, TranslationSchema> = {
  en,
  hi,
  es,
  fr,
  de,
  ar,
  zh,
  ja,
};
