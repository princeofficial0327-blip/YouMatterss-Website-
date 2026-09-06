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
import { arKW } from './i18n/ar-KW';
import { zh } from './i18n/zh';
import { ja } from './i18n/ja';

export type { TranslationSchema, LanguageConfig };

export const SUPPORTED_LANGUAGES: LanguageConfig[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸', direction: 'ltr' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', direction: 'ltr' },
  { code: 'ar-KW', name: 'Kuwaiti Arabic', nativeName: 'العربية الكويتية', flag: '🇰🇼', direction: 'rtl' },
  { code: 'ar', name: 'Arabic (UAE)', nativeName: 'العربية (الإمارات)', flag: '🇦🇪', direction: 'rtl' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', direction: 'ltr' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', direction: 'ltr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', direction: 'ltr' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳', direction: 'ltr' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', direction: 'ltr' },
];

export const translations: Record<string, TranslationSchema> = {
  en,
  hi,
  'ar-KW': arKW,
  ar,
  es,
  fr,
  de,
  zh,
  ja,
};
