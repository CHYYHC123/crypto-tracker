import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { AlertTriangle, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { defaultDataSource, type ExchangeType } from '@/config/exchangeConfig';
import { getDataSource } from '@/utils/local';

// 组件
import DraggableContent from '@/components/DraggableContent/index';
import { CustomToaster } from '@/components/CustomToaster/index';
import { CoinsContent, SortableCoinItem } from '@/content/components/coins';
import { CoinsFooter } from '@/content/components/coinsFooter';
import { CoinsHeader } from '@/content/components/coinsHeader';

// hooks
import { usePriceAlertManager } from '@/hooks/usePriceAlertManager';
import { useDataStatusDetail } from '@/hooks/useDataStatus';
import { useIsMobile } from '@/hooks/useIsMobile';
import { usePriceAlerts } from '@/content/hooks/usePriceAlerts';
import { useGlobalAlerts } from '@/content/hooks/useGlobalAlerts';
import { useAssetTokens } from '@/content/hooks/useAssetTokens';
import { useContentResync } from '@/content/hooks/useContentResync';

// type
import type { AssetItem } from '@/types/asset';

// dnd-kit
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { restrictToParentElement, restrictToVerticalAxis } from '@dnd-kit/modifiers';

export default function ContentMain() {
  const [collapsed, setCollapsed] = useState(true);
  const [tokens, setTokens] = useAssetTokens();
  const [dataSource, setDataSourceState] = useState<ExchangeType>(defaultDataSource);

  useEffect(() => {
    getDataSource().then(setDataSourceState).catch(() => {});

    const onStorageChange = (changes: Record<string, chrome.storage.StorageChange>, areaName: string) => {
      if (areaName !== 'local' || !changes.data_source?.newValue) return;
      setDataSourceState(changes.data_source.newValue as ExchangeType);
    };

    chrome.storage.onChanged.addListener(onStorageChange);
    return () => chrome.storage.onChanged.removeListener(onStorageChange);
  }, []);

  const priceAlerts = usePriceAlerts();

  const contentRef = useRef<HTMLDivElement | null>(null); // 绑定到 motion.div

  useContentResync();

  /**
   * 移动端隐藏token表
   */
  const isMobile = useIsMobile();

  // 网络状态
  const { status, showConnectionWarning } = useDataStatusDetail();
  const { t: tWarn } = useTranslation('translation', { keyPrefix: 'connectionWarning' });
  const [warningDismissed, setWarningDismissed] = useState(false);

  useEffect(() => {
    if (!showConnectionWarning) {
      setWarningDismissed(false);
    }
  }, [showConnectionWarning, dataSource]);

  // 管理预警消息
  usePriceAlertManager(tokens);
  useGlobalAlerts(tokens);

  // 是否正在排序拖拽（用于禁用外层拖拽）
  const [isSorting, setIsSorting] = useState(false);

  // dnd-kit 传感器配置
  // 使用 delay 而非 distance，避免和外层 motion.div 拖拽冲突
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        delay: 200, // 按住 200ms 后才激活排序
        tolerance: 5 // 允许 5px 的移动容差
      }
    })
  );

  // 排序开始
  const handleSortStart = () => {
    setIsSorting(true);
  };

  // 处理拖拽结束
  const handleSortEnd = (event: DragEndEvent) => {
    setIsSorting(false);
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setTokens(items => {
        const oldIndex = items.findIndex(item => item.symbol === active.id);
        const newIndex = items.findIndex(item => item.symbol === over.id);

        const newItems = arrayMove(items, oldIndex, newIndex);

        // 通知 Background 更新顺序（不触发 WebSocket 重连）
        const newOrder = newItems.map(item => item.symbol);
        chrome.runtime.sendMessage({ type: 'REORDER_TOKENS', payload: { order: newOrder } });

        return newItems;
      });
    }
  };

  // 手动刷新
  const refreshData = () => {
    chrome.runtime.sendMessage({ type: 'REFRESH', payload: { falg: true } }, response => {
      const toastType = response.success ? 'success' : 'error';
      toast[toastType](response?.msg, { duration: 2000 });
    });
  };

  return (
    <>
      {!isMobile && (
        <DraggableContent disabled={isSorting}>
          <CustomToaster />
          <CoinsContent layout className="w-60 max-h-100 flex flex-col overflow-hidden">
            {/* 固定在顶部的 Header */}
            <div className="shrink-0">
              <CoinsHeader status={status} collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} displayToken={tokens?.length > 0 ? tokens[0] : null} exchange={dataSource} priceAlerts={priceAlerts} onRefresh={refreshData} />
            </div>

            {/* 连接异常提示（折叠时也不隐藏） */}
            {showConnectionWarning && !warningDismissed && (
              <div className="shrink-0 mx-2 mb-2 flex items-start gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2 py-1.5 text-[10px] leading-snug">
                <AlertTriangle size={13} className="mt-0.5 shrink-0 text-amber-500" />
                <p className="min-w-0 flex-1 text-foreground">{tWarn('message')}</p>
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    setWarningDismissed(true);
                  }}
                  className="shrink-0 text-muted hover:text-foreground cursor-pointer"
                  aria-label="Close"
                >
                  <X size={12} />
                </button>
              </div>
            )}

            {/* 可滚动的中间内容区域 */}
            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  ref={contentRef}
                  key="content"
                  initial={{ maxHeight: 0, opacity: 0 }}
                  animate={{ maxHeight: '400px', opacity: 1 }}
                  exit={{ maxHeight: 0, opacity: 0 }}
                  transition={{
                    maxHeight: { duration: 0.3, ease: 'easeInOut' },
                    opacity: { duration: 0.2, ease: 'easeInOut' }
                  }}
                  className="flex-1 overflow-y-auto scrollbar-hide px-3 pt-2 pb-0 space-y-2 min-h-0"
                >
                  {/* 拖拽列表容器 - restrictToParentElement 会限制在这个容器内 */}
                  <div className="space-y-2">
                    <DndContext sensors={sensors} collisionDetection={closestCenter} modifiers={[restrictToVerticalAxis, restrictToParentElement]} onDragStart={handleSortStart} onDragEnd={handleSortEnd}>
                      <SortableContext items={tokens.map(t => t.symbol)} strategy={verticalListSortingStrategy}>
                        {tokens?.map((coin: AssetItem) => (
                          <SortableCoinItem key={coin.symbol} coin={coin} exchange={dataSource} priceAlerts={priceAlerts} />
                        ))}
                      </SortableContext>
                    </DndContext>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 固定在底部的 Footer */}
            {!collapsed && (
              <div className="shrink-0">
                <CoinsFooter status={status} onRefresh={refreshData} />
              </div>
            )}
          </CoinsContent>
        </DraggableContent>
      )}
    </>
  );
}
