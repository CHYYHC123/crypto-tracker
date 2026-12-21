import OKXLOGO from '@/assets/image/logo/okx_logo.png';
import GATELOGO from '@/assets/image/logo/gate_logo.png';
import BNLOGO from '@/assets/image/logo/bn_logo.png';

import { GlobalAlerts } from '@/types';
/** 默认展示币种 */
export const defaultCoinList = ['BTC', 'ETH', 'BNB', 'SOL', 'LINK'];
export const POPULAR_TOKENS = ['BTC', 'ETH', 'BNB', 'SOL', 'LINK', 'XRP'] as const;

/** 默认 全局预警配置 */
export const defaultGlobalAlert: GlobalAlerts = { bull: '10', bear: '10', step: '1', enabled: true };

/** 交易所常量（单一真相源） */
export const Exchange = {
  OKX: 'OKX',
  Gate: 'Gate',
  BN: 'BN',
  HL: 'HL', // 不做这个交易所了
  BNStock: 'BNStock',
  BNFutures: 'BNFutures'
} as const;

/** 交易所类型 */
export type ExchangeType = (typeof Exchange)[keyof typeof Exchange];

/** 交易市场类型：现货 or 合约 */
export type MarketType = 'spot' | 'futures';

/** 默认数据源 */
export const defaultDataSource: ExchangeType = Exchange.BN;

/** 交易所 UI 信息接口 */
export interface ExchangeInfo {
  type: ExchangeType;
  name: string;
  logo: string; // 图片 URL（通过 Vite 导入的图片会被处理为字符串）
  needsVPN: boolean;
  disabled: boolean;
  market: MarketType; // 现货 or 合约
}

/** 用户可在 UI 中切换的加密货币交易所（不含 BNStock 等内部专用类型） */
export type SelectableExchangeType = Exclude<ExchangeType, typeof Exchange.BNStock>;

/** 交易所 UI 信息配置 */
export const ExchangeListMap: Record<SelectableExchangeType, Omit<ExchangeInfo, 'type'>> = {
  [Exchange.BN]: {
    name: 'Binance',
    logo: BNLOGO,
    needsVPN: true,
    disabled: false,
    market: 'spot'
  },
  [Exchange.BNFutures]: {
    name: 'Binance',
    logo: BNLOGO,
    needsVPN: true,
    disabled: false,
    market: 'futures'
  },
  [Exchange.OKX]: {
    name: 'OKX',
    logo: OKXLOGO,
    needsVPN: true,
    disabled: false,
    market: 'spot'
  },
  [Exchange.Gate]: {
    name: 'Gate.io',
    logo: GATELOGO,
    needsVPN: false,
    disabled: false,
    market: 'spot'
  },

  [Exchange.HL]: {
    name: 'Hyperliquid',
    logo: OKXLOGO, // 暂时使用 OKX logo
    needsVPN: true,
    disabled: true,
    market: 'spot'
  }
};

type SubscribeBuilder = (tokenList: string[]) => any;

interface ExchangeConfig {
  wsUrl: string;
  buildSubscribeMessage: SubscribeBuilder;
  /** 无论 tokenList 是否为空，都发送订阅消息（适用于订阅全局流的交易所，如 BNStock） */
  alwaysSubscribe?: boolean;
}

// 订阅交易所信息构建器
const OKXConfig: ExchangeConfig = {
  wsUrl: 'wss://wspri.okx.com:8443/ws/v5/ipublic',
  buildSubscribeMessage(tokenList) {
    return {
      op: 'subscribe',
      args: tokenList.map(token => ({
        channel: 'tickers',
        instId: `${token.toUpperCase()}-USDT`
      }))
    };
  }
};

const GateConfig: ExchangeConfig = {
  wsUrl: 'wss://api.gateio.ws/ws/v4/spot',
  buildSubscribeMessage(tokenList) {
    return {
      time: Date.now(),
      channel: 'spot.tickers',
      event: 'subscribe',
      payload: tokenList.map(token => `${token}_USDT`)
    };
  }
};

// 币安现货 交易所配置
const BNConfig: ExchangeConfig = {
  wsUrl: 'wss://stream.binance.com:9443/ws',
  buildSubscribeMessage(tokenList) {
    return {
      method: 'SUBSCRIBE',
      params: tokenList.map(token => `${token.toLowerCase()}usdt@ticker`),
      id: Date.now()
    };
  }
};

// 币安合约（U本位永续合约）行情
const BNFuturesConfig: ExchangeConfig = {
  wsUrl: 'wss://fstream.binance.com/market/stream',
  buildSubscribeMessage(tokenList) {
    return {
      method: 'SUBSCRIBE',
      params: tokenList.map(token => `${token.toLowerCase()}usdt@ticker`),
      id: 1
    };
  }
};

// hyperliquid 交易所配置
const HLConfig: ExchangeConfig = {
  wsUrl: 'wss://api.hyperliquid.xyz/ws',

  buildSubscribeMessage(tokenList: string[], interval: '1m' | '5m' | '1h' | '1d' = '1d') {
    // Hyperliquid 要求 coin 为大写，如 BTC / ETH
    return tokenList.map(symbol => ({
      method: 'subscribe',
      subscription: {
        type: 'candle',
        coin: symbol.toUpperCase(),
        interval // 你之后可以做成配置项
      }
    }));
  }
};

// 币安美股 交易所配置
const BNStockConfig: ExchangeConfig = {
  wsUrl: 'wss://nbstream.binance.com/equity/stream',
  alwaysSubscribe: true,
  buildSubscribeMessage(_tokenList) {
    return { method: 'SUBSCRIBE', params: ['price'], id: 1 };
  }
};

export const ExchangeConfigMap: Record<ExchangeType, ExchangeConfig> = {
  [Exchange.OKX]: OKXConfig,
  [Exchange.BN]: BNConfig,
  [Exchange.BNFutures]: BNFuturesConfig,
  [Exchange.Gate]: GateConfig,
  [Exchange.HL]: HLConfig,
  [Exchange.BNStock]: BNStockConfig
};
