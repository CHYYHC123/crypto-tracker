import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from './locales/en';
import zh from './locales/zh';
import zhTW from './locales/zh-TW';
import ja from './locales/ja';
import ko from './locales/ko';
import { APP_LANGUAGES, normalizeLanguage } from '@/utils/local';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      zh: { translation: zh },
      'zh-TW': { translation: zhTW },
      ja: { translation: ja },
      ko: { translation: ko }
    },
    supportedLngs: APP_LANGUAGES,
    fallbackLng: 'en', // 当检测出的语言不在 resources 中时使用的默认语言
    detection: {
      // 检查顺序：优先读取用户手动设置并缓存的值，若无则读取浏览器系统语言
      order: ['localStorage', 'navigator'],
      // 缓存用户手动切换的语言设置
      caches: ['localStorage'],
      lookupLocalStorage: 'app_user_lang',
      convertDetectedLanguage: normalizeLanguage
    },
    interpolation: {
      escapeValue: false // React 已具备 XSS 防护
    }
  });

export default i18n;
