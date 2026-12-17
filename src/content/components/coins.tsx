import { memo } from 'react';
import type { ComponentProps } from 'react';
import { useTranslation } from 'react-i18next';
import Logo from '@/components/common/logo';
import { motion } from 'framer-motion';

import { GripVertical } from 'lucide-react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { cn } from '@/lib/utils';
import { getChangeColorClass } from '@/utils/index';
import { formatNumWithCommas, formatChange } from '@/utils/num';
import { buildAssetPageLink } from '@/utils/buildAssetPageUrl';
import type { ExchangeType } from '@/config/exchangeConfig';
import { PriceAlert } from '@/types/index';
import type { AssetItem } from '@/types/asset';
import AssetSubInfo from '@/components/common/AssetSubInfo';

export type CoinsContentProps = ComponentProps<typeof motion.div>;

export const CoinsContent = ({ className, ...props }: CoinsContentProps) => <motion.div className={cn('relative bg-background text-foreground rounded-2xl shadow-2xl backdrop-blur-lg scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent scrollbar-hide', className)} {...props} />;

// 可排序的币种卡片组件
interface SortableCoinItemProps {
  coin: AssetItem;
  exchange?: ExchangeType;
  priceAlerts: PriceAlert[];
}

// 自定义对比函数：只有价格、涨跌幅、数据源或预警状态变化时才重新渲染
function arePropsEqual(prevProps: SortableCoinItemProps, nextProps: SortableCoinItemProps): boolean {
  if (prevProps.exchange !== nextProps.exchange) return false;

  const prevCoin = prevProps.coin;
  const nextCoin = nextProps.coin;

  // 比较价格
  if (prevCoin.price !== nextCoin.price) return false;

  // 比较涨跌幅
  if (prevCoin.change !== nextCoin.change) return false;

  // 比较预警状态：查找该币种对应的预警，比较预警的关键属性
  const prevAlert = prevProps.priceAlerts.find(a => a.symbol.toUpperCase() === prevCoin.symbol.toUpperCase());
  const nextAlert = nextProps.priceAlerts.find(a => a.symbol.toUpperCase() === nextCoin.symbol.toUpperCase());

  // 如果预警存在状态不同（一个有预警一个没有），需要重新渲染
  if (!!prevAlert !== !!nextAlert) return false;

  // 如果都有预警，比较预警的关键属性（enabled, targetPrice, direction）
  if (prevAlert && nextAlert) {
    if (prevAlert.enabled !== nextAlert.enabled) return false;
    if (prevAlert.targetPrice !== nextAlert.targetPrice) return false;
    if (prevAlert.direction !== nextAlert.direction) return false;
  }

  // 其他属性（symbol 等）变化不影响渲染，因为它们在组件生命周期内不会改变
  return true;
}

// 可排序的币种卡片组件
export const SortableCoinItem = memo(function SortableCoinItem({ coin, exchange, priceAlerts }: SortableCoinItemProps) {
  const { t } = useTranslation('translation', { keyPrefix: 'assetLink' });
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: coin.symbol });

  const assetLink = buildAssetPageLink({
    symbol: coin.symbol,
    category: coin.category ?? 'crypto',
    exchange
  });
  const linkTitle = assetLink
    ? t(assetLink.isStock ? 'openStock' : 'openCrypto', {
        symbol: coin.symbol.toUpperCase(),
        exchange: assetLink.exchangeName
      })
    : undefined;

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.8 : 1,
    zIndex: isDragging ? 100 : 1
  };

  // 查找该币种对应的预警
  const alert = priceAlerts.find(a => a.symbol.toUpperCase() === coin.symbol.toUpperCase());

  return (
    <div ref={setNodeRef} style={style} className={cn('flex justify-between items-center bg-surface hover:bg-surface-hover p-2 rounded-lg transition', isDragging ? 'shadow-lg' : '')}>
      {/* 拖拽手柄 - 阻止事件冒泡到外层 motion.div */}
      <div
        {...attributes}
        {...listeners}
        onPointerDown={e => {
          e.stopPropagation();
          // 调用原始的 onPointerDown
          listeners?.onPointerDown?.(e as any);
        }}
        className="cursor-grab active:cursor-grabbing p-1 -ml-1 mr-1 text-muted hover:text-foreground transition touch-none"
      >
        <GripVertical size={14} />
      </div>

      <div className="flex items-center gap-2 flex-1">
        <Logo symbol={coin.symbol} category={coin.category} />
        <div>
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
              {coin.symbol}
            </a>
          ) : (
            <div className="text-xs font-medium">{coin.symbol}</div>
          )}
          <AssetSubInfo coin={coin} alert={alert} fromContent />
        </div>
      </div>
      <div className="text-right mr-1">
        <div className="text-xs font-semibold">{formatNumWithCommas(coin.price ?? 0)}</div>
        <div className={`text-[10px] ${getChangeColorClass(coin.change)}`}>{formatChange(coin.change)}</div>
      </div>
    </div>
  );
}, arePropsEqual);
