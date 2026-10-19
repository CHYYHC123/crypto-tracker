import { Exchange, type ExchangeType } from '@/config/exchangeConfig';
import type { EquityInstrumentType } from '@/sidepanel/api/equity/getSymbol';
import type { AssetTypes } from '@/types/asset';

interface BuildAssetPageUrlInput {
  symbol: string;
  category: AssetTypes;
  exchange?: ExchangeType | null;
  equityType?: EquityInstrumentType | null;
}

/** 名称外链：加密货币按数据源打开 USDT 交易页，股票按 STOCK/ETF 打开 StockAnalysis。无法跳转时返回 null。 */
export function buildAssetPageUrl({ symbol, category, exchange, equityType }: BuildAssetPageUrlInput): string | null {
  const raw = symbol.trim();
  if (!raw) return null;

  if (category === 'stocks') {
    const ticker = raw.toLowerCase();
    if (equityType === 'STOCK') return `https://stockanalysis.com/stocks/${ticker}/`;
    if (equityType === 'ETF') return `https://stockanalysis.com/etf/${ticker}/`;
    return null;
  }

  const upper = raw.toUpperCase();
  const lower = raw.toLowerCase();
  if (exchange === Exchange.BN) return `https://www.binance.com/trade/${upper}_USDT`;
  if (exchange === Exchange.BNFutures) return `https://www.binance.com/futures/${upper}USDT`;
  if (exchange === Exchange.OKX) return `https://www.okx.com/trade-spot/${lower}-usdt`;
  if (exchange === Exchange.Gate) return `https://www.gate.com/trade/${upper}_USDT`;
  return null;
}
