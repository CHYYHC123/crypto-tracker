// 全局预警管理（仅供 background 使用）—— settings 和各币种 trigger 的缓存、衰减、阈值计算
// popup 读写配置请使用 @/utils/local 的 getGlobalAlerts / setGlobalAlerts

import type { GlobalAlerts, GlobalAlertsTrigger, GlobalAlertsTriggerMap } from '@/types/index';
import { defaultGlobalAlert } from '@/config/exchangeConfig';
import { getGlobalAlerts, getGlobalAlertsTrigger, setGlobalAlertsTrigger } from '@/utils/local';

// ─── 常量

const SETTINGS_KEY = 'global_alerts';

const DECAY_INTERVAL = 8 * 60 * 60 * 1000; // 8 小时减一次
const RESET_INTERVAL = 24 * 60 * 60 * 1000; // 24 小时未触发归零

// ─── 模块级缓存

let _settings: GlobalAlerts = { ...defaultGlobalAlert };
let _triggers = new Map<string, GlobalAlertsTrigger>(); // symbol（大写）→ 触发计数
let _settingsVersion = 0; // 每次 onChanged 自增，用于判断初始读取的结果是否已过期
let _initPromise: Promise<void> | null = null;

// ─── 内部工具

function saveTriggers(): void {
  setGlobalAlertsTrigger(Object.fromEntries(_triggers)).catch(err => {
    console.error('[globalAlertsManager] saveTriggers error:', err);
  });
}

/** 解析基础阈值：空、0 或非法值表示该方向不启用 */
function parseThreshold(value: string): number | null {
  const num = Number(value);
  return num > 0 ? num : null;
}

/** 旧版为所有币种共用的 { upCount, downCount, ... }，无法归属到具体币种 */
function isLegacyTrigger(stored: GlobalAlertsTriggerMap | undefined): boolean {
  return typeof (stored as { upCount?: unknown } | undefined)?.upCount === 'number';
}

// 配置变更后立即生效，并清零所有币种的计数。
// 必须在模块加载时同步注册，否则 SW 休眠期间保存配置会漏掉清零
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== 'local' || !changes[SETTINGS_KEY]) return;
  const newVal = changes[SETTINGS_KEY].newValue as GlobalAlerts | undefined;
  _settingsVersion++;
  _settings = newVal ?? { ...defaultGlobalAlert, enabled: false };
  _triggers = new Map();
  saveTriggers();
});

async function loadCache(): Promise<void> {
  const version = _settingsVersion;
  const [settings, stored] = await Promise.all([getGlobalAlerts(), getGlobalAlertsTrigger()]);

  // 读取期间配置已变更：监听器已写入最新配置并清零计数，丢弃本次结果
  if (version !== _settingsVersion) return;

  _settings = settings ?? { ...defaultGlobalAlert };
  if (isLegacyTrigger(stored)) {
    _triggers = new Map();
    saveTriggers();
  } else {
    _triggers = new Map(Object.entries(stored ?? {}));
  }
}

// ─── 初始化

/** 加载 settings 和 trigger 缓存。可重复调用，只会加载一次；失败后下次调用会重试 */
export function initGlobalAlertsCache(): Promise<void> {
  if (!_initPromise) {
    _initPromise = loadCache().catch(err => {
      _initPromise = null;
      throw err;
    });
  }
  return _initPromise;
}

// ─── 纯函数

/**
 * 计算单个币种衰减后的计数（纯函数，不含 IO）
 *  · 24h 未触发，或衰减后两个计数都为 0 → 返回 null（调用方删除该记录）
 *  · 距上次衰减满 8h → upCount/downCount 各 -1，不能为负
 *  · 无需衰减 → 原样返回
 */
export function calcDecay(trigger: GlobalAlertsTrigger, now: number): GlobalAlertsTrigger | null {
  if (now - trigger.lastTriggerAt >= RESET_INTERVAL) return null;
  if (now - trigger.lastDecayAt < DECAY_INTERVAL) return trigger;

  const upCount = Math.max(0, trigger.upCount - 1);
  const downCount = Math.max(0, trigger.downCount - 1);
  if (upCount === 0 && downCount === 0) return null;

  return { ...trigger, upCount, downCount, lastDecayAt: now };
}

// ─── 对外接口（调用前需先完成 initGlobalAlertsCache）

export function isGlobalAlertsEnabled(): boolean {
  return !!_settings.enabled;
}

/** 对所有币种执行衰减，仅在有变化时写入 storage */
export function decayTriggers(now: number): void {
  let changed = false;
  for (const [symbol, trigger] of _triggers) {
    const next = calcDecay(trigger, now);
    if (next === trigger) continue;
    changed = true;
    if (next) _triggers.set(symbol, next);
    else _triggers.delete(symbol);
  }
  if (changed) saveTriggers();
}

/**
 * 计算指定币种（大写 symbol）当前的有效阈值，null 表示该方向不启用
 */
export function getEffectiveThresholds(symbol: string): { effectiveBull: number | null; effectiveBear: number | null } {
  const step = Number(_settings.step) || 0;
  const bullBase = parseThreshold(_settings.bull);
  const bearBase = parseThreshold(_settings.bear);
  const trigger = _triggers.get(symbol);

  return {
    effectiveBull: bullBase !== null ? bullBase + step * (trigger?.upCount ?? 0) : null,
    effectiveBear: bearBase !== null ? bearBase + step * (trigger?.downCount ?? 0) : null
  };
}

/** 触发通知后，更新各币种自己的计数并写入 storage */
export function recordTriggers(upSymbols: string[], downSymbols: string[], now: number): void {
  const record = (symbol: string, up: number, down: number) => {
    const prev = _triggers.get(symbol);
    _triggers.set(symbol, {
      upCount: (prev?.upCount ?? 0) + up,
      downCount: (prev?.downCount ?? 0) + down,
      lastTriggerAt: now,
      lastDecayAt: prev?.lastDecayAt ?? now // 首次触发从现在起计 8h
    });
  };
  upSymbols.forEach(symbol => record(symbol, 1, 0));
  downSymbols.forEach(symbol => record(symbol, 0, 1));
  saveTriggers();
}
