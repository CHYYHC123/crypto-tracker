import { Exchange, type ExchangeType } from '@/config/exchangeConfig';
import type { AssetTypes } from '@/types/asset';

/**
 * 各交易所返佣邀请码配置。
 * 留空字符串时不会在 URL 上拼接 ref 参数，后续填入即可自动生效。
 */
export const EXCHANGE_REFERRAL_CODES: Partial<Record<ExchangeType, string>> = {
  [Exchange.BN]: 'BVN4OFDS',
  [Exchange.BNFutures]: 'BVN4OFDS',
  [Exchange.BNStock]: 'BVN4OFDS',
  [Exchange.OKX]: 'XXKJTYWC',
  [Exchange.Gate]: 'BARCUF1e'
};

export interface BuildAssetPageLinkInput {
  symbol: string;
  category: AssetTypes;
  exchange?: ExchangeType | null;
}

export interface AssetPageLink {
  url: string;
  /** 目标平台展示名，用于悬停 title 文案 */
  exchangeName: string;
  isStock: boolean;
}

function appendQuery(url: string, params: Record<string, string | undefined>): string {
  const entries = Object.entries(params)
    .map(([key, value]) => [key, value?.trim()] as const)
    .filter((entry): entry is readonly [string, string] => Boolean(entry[1]));

  if (entries.length === 0) return url;
  const separator = url.includes('?') ? '&' : '?';
  const query = entries.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join('&');
  return `${url}${separator}${query}`;
}

/**
 * 生成资产对应的交易所页面外链与平台展示名。
 * - 股票：跳转币安股票页面（EQ_{SYMBOL}）
 * - 加密货币：按当前数据源跳转对应交易所 USDT 交易对页面
 * 无法跳转时返回 null。
 */
export function buildAssetPageLink({ symbol, category, exchange }: BuildAssetPageLinkInput): AssetPageLink | null {
  const raw = symbol.trim();
  if (!raw) return null;

  const upper = raw.toUpperCase();
  const lower = raw.toLowerCase();

  if (category === 'stocks') {
    return {
      url: appendQuery(`https://www.binance.com/stocks/EQ_${upper}`, { ref: EXCHANGE_REFERRAL_CODES[Exchange.BNStock] }),
      exchangeName: 'Binance Stock',
      isStock: true
    };
  }

  if (exchange === Exchange.BN) {
    return {
      url: appendQuery(`https://www.binance.com/trade/${upper}_USDT`, { ref: EXCHANGE_REFERRAL_CODES[Exchange.BN] }),
      exchangeName: 'Binance',
      isStock: false
    };
  }

  if (exchange === Exchange.BNFutures) {
    return {
      url: appendQuery(`https://www.binance.com/futures/${upper}USDT`, { ref: EXCHANGE_REFERRAL_CODES[Exchange.BNFutures] }),
      exchangeName: 'Binance Futures',
      isStock: false
    };
  }

  if (exchange === Exchange.OKX) {
    return {
      url: appendQuery(`https://www.okx.com/trade-spot/${lower}-usdt`, { channelId: EXCHANGE_REFERRAL_CODES[Exchange.OKX] }),
      exchangeName: 'OKX',
      isStock: false
    };
  }

  if (exchange === Exchange.Gate) {
    const gateRef = EXCHANGE_REFERRAL_CODES[Exchange.Gate];
    return {
      url: appendQuery(`https://www.gate.com/trade/${upper}_USDT`, gateRef ? { ref: gateRef, ref_type: '103' } : {}),
      exchangeName: 'Gate.io',
      isStock: false
    };
  }

  return null;
}

/** 仅返回外链 URL（便捷封装） */
export function buildAssetPageUrl(input: BuildAssetPageLinkInput): string | null {
  return buildAssetPageLink(input)?.url ?? null;
}
