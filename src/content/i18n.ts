/**
 * 内容脚本（注入到宿主页面）专用的 i18n 实例。
 *
 * 不复用 `@/i18n`：该模块会通过 i18next-browser-languagedetector 读写 localStorage，
 * 而内容脚本的 localStorage 与宿主页面共享，会污染网站的存储。
 * 这里以 chrome.storage.local.language 为唯一语言源，不写入任何 localStorage。
 */
import i18next from 'i18next';
import en from '@/i18n/locales/en';
import zh from '@/i18n/locales/zh';
import zhTW from '@/i18n/locales/zh-TW';
import ja from '@/i18n/locales/ja';
import ko from '@/i18n/locales/ko';
import { DEFAULT_LANGUAGE, getLanguage, isAppLanguage, type AppLanguage } from '@/utils/local';

export const contentI18n = i18next.createInstance();

/** 初始化内容脚本的 i18n 并监听语言变更；返回取消监听函数 */
export async function initContentI18n(): Promise<() => void> {
  let lng: AppLanguage = DEFAULT_LANGUAGE;
  try {
    lng = await getLanguage();
  } catch {
    // 扩展上下文异常时退回默认语言
  }

  await contentI18n.init({
    lng,
    fallbackLng: 'en',
    resources: {
      en: { translation: en },
      zh: { translation: zh },
      'zh-TW': { translation: zhTW },
      ja: { translation: ja },
      ko: { translation: ko }
    },
    interpolation: {
      escapeValue: false // React 已具备 XSS 防护
    }
  });

  const onStorage = (changes: Record<string, chrome.storage.StorageChange>, areaName: string) => {
    if (areaName !== 'local' || !changes.language) return;
    const next = changes.language.newValue;
    if (!isAppLanguage(next)) return;
    void contentI18n.changeLanguage(next);
  };

  chrome.storage.onChanged.addListener(onStorage);
  return () => chrome.storage.onChanged.removeListener(onStorage);
}
