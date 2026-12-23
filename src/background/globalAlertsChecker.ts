// 全局预警检测 —— 涨跌幅与有效阈值比较、冷却期管理、弹出系统通知
// settings 与触发计数由 globalAlertsManager 管理

import type { AssetItem } from '@/types/asset';
import { throttle } from '@/utils/index';
import { initGlobalAlertsCache, isGlobalAlertsEnabled, decayTriggers, getEffectiveThresholds, recordTriggers } from '@/background/globalAlertsManager';

const COOLDOWN = 15 * 60 * 1000;
const CHECK_INTERVAL = 3000;
const COOLDOWN_KEY = 'global_alerts_cooldown';

/** symbol → 上次触发时间。同步到 storage.session，SW 被回收后仍可恢复 */
let cooldownMap = new Map<string, number>();
let readyPromise: Promise<void> | null = null;

async function loadState(): Promise<void> {
  const [res] = await Promise.all([chrome.storage.session.get(COOLDOWN_KEY), initGlobalAlertsCache()]);
  cooldownMap = new Map(Object.entries((res[COOLDOWN_KEY] as Record<string, number> | undefined) ?? {}));
}

/** 确保状态只加载一次；失败后下次检查会重试 */
function ensureReady(): Promise<void> {
  if (!readyPromise) {
    readyPromise = loadState().catch(err => {
      readyPromise = null;
      throw err;
    });
  }
  return readyPromise;
}

function saveCooldown(now: number): void {
  for (const [symbol, time] of cooldownMap) {
    if (now - time >= COOLDOWN) cooldownMap.delete(symbol);
  }
  chrome.storage.session.set({ [COOLDOWN_KEY]: Object.fromEntries(cooldownMap) }).catch(err => {
    console.error('[globalAlertsChecker] 冷却时间写入失败:', err);
  });
}

async function runCheck(list: AssetItem[]): Promise<void> {
  await ensureReady();

  // 以下到函数结束必须保持同步，避免并发检查重复触发
  if (!isGlobalAlertsEnabled()) return;

  const now = Date.now();
  decayTriggers(now);

  const upTokens: string[] = [];
  const downTokens: string[] = [];
  const upLabels: string[] = [];
  const downLabels: string[] = [];

  for (const { symbol: rawSymbol, price, change } of list) {
    // price 为 0 表示尚未取得行情
    if (!rawSymbol || !(price > 0) || change == null) continue;

    const symbol = rawSymbol.toUpperCase();
    if (now - (cooldownMap.get(symbol) ?? 0) < COOLDOWN) continue;

    // 每个币种的阈值独立递增
    const { effectiveBull, effectiveBear } = getEffectiveThresholds(symbol);
    if (effectiveBull !== null && change >= effectiveBull) {
      upTokens.push(symbol);
      upLabels.push(`${symbol}(>${effectiveBull}%)`);
    } else if (effectiveBear !== null && change <= -effectiveBear) {
      downTokens.push(symbol);
      downLabels.push(`${symbol}(<-${effectiveBear}%)`);
    } else {
      continue;
    }
    cooldownMap.set(symbol, now);
  }

  if (!upTokens.length && !downTokens.length) return;

  const messages: string[] = [];
  if (upTokens.length) messages.push(`🚀 Up: ${upLabels.join(', ')}`);
  if (downTokens.length) messages.push(`🔻 Down: ${downLabels.join(', ')}`);

  chrome.notifications
    .create({
      type: 'basic',
      iconUrl: chrome.runtime.getURL('/logo128.png'),
      title: 'Global Price Monitor',
      message: messages.join('\n'),
      priority: 2
    })
    .catch(err => console.error('[globalAlertsChecker] 通知创建失败:', err));

  recordTriggers(upTokens, downTokens, now);
  saveCooldown(now);
}

/** 检查全局预警（3s 节流）。异常在内部处理，不影响价格推送 */
export const checkGlobalAlerts: (list: AssetItem[]) => void = throttle((list: AssetItem[]) => {
  runCheck(list).catch(err => console.error('[globalAlertsChecker] 检查失败:', err));
}, CHECK_INTERVAL);
