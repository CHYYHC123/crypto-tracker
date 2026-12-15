/**
 * Chrome storage.local 统一访问层
 *
 * 规则：整个项目只有这里直接调用 chrome.storage.local，
 * 其他模块通过本文件导出的具名函数读写 storage。
 *
 * 例外：coinsManager / globalAlertsManager 有自己的内存缓存层，
 * 其内部可继续直接访问 storage，无需经过此文件。
 */

import type { PriceAlert, GlobalAlerts, GlobalAlertsTrigger, AssetTypes } from '@/types/index';
import type { CoinRecord, SidepanelAssetPayload } from '@/types/asset';
import { defaultDataSource, ExchangeListMap, type ExchangeType, type SelectableExchangeType } from '@/config/exchangeConfig';
import { DEFAULT_THEME, type ThemeId } from '@/utils/theme';

// ─── Schema：所有 key 与其值类型的唯一映射

export type AppLanguage = 'en' | 'zh' | 'zh-TW' | 'ja' | 'ko';

export const APP_LANGUAGES: AppLanguage[] = ['en', 'zh', 'zh-TW', 'ja', 'ko'];

export const DEFAULT_LANGUAGE: AppLanguage = 'en';

interface LocalSchema {
  data_source: ExchangeType;
  asset_type: AssetTypes;
  theme: ThemeId;
  language: AppLanguage;
  asset_type_switched: boolean;
  price_alerts: PriceAlert[];
  stocks_price_alerts: PriceAlert[];
  coins: CoinRecord[];
  stocks_list: string[];
  token_string: string;
  ga_client_id: string;
  global_alerts: GlobalAlerts;
  global_alerts_trigger: GlobalAlertsTrigger;
  sidepanel_asset: SidepanelAssetPayload;
}

// ─── 泛型底层（不对外导出

async function getLocal<K extends keyof LocalSchema>(key: K): Promise<LocalSchema[K] | undefined> {
  const result = await chrome.storage.local.get(key);
  return result[key] as LocalSchema[K] | undefined;
}

async function setLocal<K extends keyof LocalSchema>(key: K, value: LocalSchema[K]): Promise<void> {
  await chrome.storage.local.set({ [key]: value });
}

async function removeLocal<K extends keyof LocalSchema>(key: K): Promise<void> {
  await chrome.storage.local.remove(key);
}

// ─── data_source

/**
 * 读取数据源，含 disabled 校验：
 * - 所选交易所已禁用 → 重置为默认值并返回（修复无效状态）
 * 默认值的写入由 background/initDefaultStorage 在安装时统一处理。
 */
export async function getDataSource(): Promise<ExchangeType> {
  const exchange = (await getLocal('data_source')) ?? defaultDataSource;

  if (ExchangeListMap[exchange as SelectableExchangeType]?.disabled) {
    await setLocal('data_source', defaultDataSource);
    return defaultDataSource;
  }

  return exchange;
}

export const setDataSource = (v: ExchangeType): Promise<void> => setLocal('data_source', v);

// ─── asset_type

/** 读取资产类型，未设置时默认返回 'crypto' */
export async function getAssetType(): Promise<AssetTypes> {
  return (await getLocal('asset_type')) ?? 'crypto';
}

export const setAssetType = (v: AssetTypes): Promise<void> => setLocal('asset_type', v);

// ─── theme

/** 读取主题，未设置时返回默认主题 */
export async function getTheme(): Promise<ThemeId> {
  return (await getLocal('theme')) ?? DEFAULT_THEME;
}

export const setTheme = (v: ThemeId): Promise<void> => setLocal('theme', v);

// ─── language

export function isAppLanguage(v: unknown): v is AppLanguage {
  return typeof v === 'string' && (APP_LANGUAGES as readonly string[]).includes(v);
}

/**
 * 将任意浏览器/i18next 语言标识规范化为受支持的 AppLanguage。
 * 区分简体中文 (zh) 与繁体中文 (zh-TW / zh-HK / zh-MO / zh-Hant)。
 */
export function normalizeLanguage(lng: string | undefined | null): AppLanguage {
  if (!lng) return DEFAULT_LANGUAGE;
  const lower = lng.toLowerCase().replace(/_/g, '-');
  if (lower === 'zh-tw' || lower === 'zh-hk' || lower === 'zh-mo' || lower.startsWith('zh-hant')) {
    return 'zh-TW';
  }
  const base = lower.split('-')[0];
  if (base === 'zh') return 'zh';
  if (base === 'ja') return 'ja';
  if (base === 'ko') return 'ko';
  return 'en';
}

/**
 * 读取语言：优先 chrome.storage；若无则从 i18next localStorage 缓存迁移。
 */
export async function getLanguage(): Promise<AppLanguage> {
  const stored = await getLocal('language');
  if (isAppLanguage(stored)) return stored;

  try {
    const ls = localStorage.getItem('app_user_lang');
    if (isAppLanguage(ls)) {
      await setLocal('language', ls);
      return ls;
    }
  } catch {
    // ignore
  }

  return DEFAULT_LANGUAGE;
}

export const setLanguage = (v: AppLanguage): Promise<void> => setLocal('language', v);

// ─── asset_type_switched

/** 用户是否已手动切换过资产类型（用于隐藏 NEW 标志） */
export const getAssetTypeSwitched = (): Promise<boolean | undefined> => getLocal('asset_type_switched');

export const setAssetTypeSwitched = (): Promise<void> => setLocal('asset_type_switched', true);

// ─── price_alerts

export const getPriceAlerts = (): Promise<PriceAlert[] | undefined> => getLocal('price_alerts');

export const setPriceAlerts = (v: PriceAlert[]): Promise<void> => setLocal('price_alerts', v);

// ─── stocks_price_alerts

export const getStocksPriceAlerts = (): Promise<PriceAlert[] | undefined> => getLocal('stocks_price_alerts');

export const setStocksPriceAlerts = (v: PriceAlert[]): Promise<void> => setLocal('stocks_price_alerts', v);

// ─── coins

/**
 * 读取 coins 列表，并自动归一化混合格式（兼容旧版 string[] 及混合数组）。
 * 旧版存储可能为纯字符串 "BTC" 或混合格式 ["BTC", {symbol:"ETH"}]，
 * 统一转为 CoinRecord[] 后返回，避免上层调用方各自处理。
 */
export async function getCoinsFromStorage(): Promise<CoinRecord[] | undefined> {
  const raw = await getLocal('coins');
  if (!raw) return undefined;
  return raw.map(c => (typeof c === 'string' ? { symbol: c } : c)) as CoinRecord[];
}

export const setCoinsToStorage = (v: CoinRecord[]): Promise<void> => setLocal('coins', v);

// ─── stocks_list

export const getStocksList = (): Promise<string[] | undefined> => getLocal('stocks_list');

export const setStocksList = (v: string[]): Promise<void> => setLocal('stocks_list', v);

// ─── sidepanel_asset

export const getSidepanelAsset = (): Promise<SidepanelAssetPayload | undefined> => getLocal('sidepanel_asset');

export const setSidepanelAsset = (v: SidepanelAssetPayload): Promise<void> => setLocal('sidepanel_asset', v);

export const clearSidepanelAsset = (): Promise<void> => removeLocal('sidepanel_asset');

// ─── token_string

export const getTokenString = (): Promise<string | undefined> => getLocal('token_string');

export const setTokenString = (v: string): Promise<void> => setLocal('token_string', v);

// ─── ga_client_id

/** 读取 GA client id，不存在时自动生成并持久化 */
export async function getGaClientId(): Promise<string> {
  const existing = await getLocal('ga_client_id');
  if (existing) return existing;
  const newId = crypto.randomUUID();
  await setLocal('ga_client_id', newId);
  return newId;
}

export const setGaClientId = (v: string): Promise<void> => setLocal('ga_client_id', v);

// ─── global_alerts

export const getGlobalAlerts = (): Promise<GlobalAlerts | undefined> => getLocal('global_alerts');

export const setGlobalAlerts = (v: GlobalAlerts): Promise<void> => setLocal('global_alerts', v);

// ─── global_alerts_trigger

export const getGlobalAlertsTrigger = (): Promise<GlobalAlertsTrigger | undefined> => getLocal('global_alerts_trigger');

export const setGlobalAlertsTrigger = (v: GlobalAlertsTrigger): Promise<void> => setLocal('global_alerts_trigger', v);
