import { memo, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Minus } from 'lucide-react';
import { DataStatus } from '@/types/index';
import NetworkState from '@/content/components/networkState';
import { formatNumWithCommas } from '@/utils/num';
import { buildAssetPageLink } from '@/utils/buildAssetPageUrl';
import type { ExchangeType } from '@/config/exchangeConfig';
import { PriceAlert } from '@/types/index';
import type { AssetItem } from '@/types/asset';
import Logo from '@/components/common/logo';
import AssetSubInfo from '@/components/common/AssetSubInfo';
// 头部组件
interface CoinsHeaderProps {
  /** 网络状态 */
  status: DataStatus;

  /** 展开收起 */
  collapsed: boolean;
  onToggle: () => void;

  /** 显示的 token  */
  displayToken: AssetItem | null;

  /** 当前数据源 */
  exchange?: ExchangeType;

  /** 价格预警 */
  priceAlerts: PriceAlert[];

  /** 刷新数据回调 */
  onRefresh: () => void;
}

export const CoinsHeader = memo(({ status, collapsed, displayToken, exchange, priceAlerts, onToggle, onRefresh }: CoinsHeaderProps) => {
  const { t } = useTranslation('translation', { keyPrefix: 'assetLink' });

  const assetLink = useMemo(() => {
    if (!displayToken) return null;
    return buildAssetPageLink({
      symbol: displayToken.symbol,
      category: displayToken.category ?? 'crypto',
      exchange
    });
  }, [displayToken, exchange]);

  const linkTitle = assetLink && displayToken
    ? t(assetLink.isStock ? 'openStock' : 'openCrypto', {
        symbol: displayToken.symbol.toUpperCase(),
        exchange: assetLink.exchangeName
      })
    : undefined;
  // 查找当前 token 的预警信息
  const currentAlert = useMemo(() => {
    if (!displayToken) return null;
    return priceAlerts.find(a => a.symbol.toUpperCase() === displayToken.symbol.toUpperCase()) || null;
  }, [displayToken, priceAlerts]);

  // 格式化涨跌幅显示
  const changeDisplay = useMemo(() => {
    if (!displayToken?.change) return null;
    const change = displayToken.change;
    const isPositive = change >= 0;
    return {
      text: `${isPositive ? '+' : ''}${change}%`,
      className: isPositive ? 'text-success' : 'text-danger'
    };
  }, [displayToken?.change]);

  return (
    <div className="flex justify-between items-center p-3 cursor-move bg-background backdrop-blur-lg z-10">
      {collapsed && displayToken ? (
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center">
            <Logo symbol={displayToken.symbol} category={displayToken.category} />
            <div className="ml-2">
              {assetLink ? (
                <a
                  href={assetLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={linkTitle}
                  onClick={e => e.stopPropagation()}
                  onPointerDown={e => e.stopPropagation()}
                  className="inline-block text-xs font-medium hover:underline cursor-pointer"
                >
                  {displayToken.symbol}
                </a>
              ) : (
                <div className="text-xs font-medium">{displayToken.symbol}</div>
              )}
              <AssetSubInfo coin={displayToken} alert={currentAlert} fromContent />
            </div>
          </div>

          {status !== DataStatus.LIVE ? (
            <div className="mr-3" onClick={onRefresh}>
              <NetworkState status={status} className="cursor-pointer" />
            </div>
          ) : (
            <div className="mr-3 text-right">
              {displayToken.price && <div className="text-xs font-semibold">{formatNumWithCommas(displayToken.price)}</div>}
              <div className={`text-[10px] ${changeDisplay?.className}`}>{changeDisplay?.text ?? '0%'}</div>
            </div>
          )}
        </div>
      ) : (
        <h2 className="text-sm font-semibold text-foreground-bold">Crypto Tracker</h2>
      )}

      <div className="flex gap-2 items-center ml-2">
        <button onClick={onToggle} className="text-xs px-1 py-1 bg-surface rounded-md hover:bg-surface-hover transition cursor-pointer" aria-label={collapsed ? '展开' : '收起'}>
          {collapsed ? <Plus size={12} /> : <Minus size={12} />}
        </button>
      </div>
    </div>
  );
});

CoinsHeader.displayName = 'CoinsHeader';
