import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, X } from 'lucide-react';
import { usePriceFetcher } from '@/popup/hooks/usePriceFetcher';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { defaultDataSource, type ExchangeType } from '@/config/exchangeConfig';
import { getDataSource } from '@/utils/local';
import { useDataStatusDetail } from '@/hooks/useDataStatus';

// @ts-ignore
import ActionMenu from '@/components/common/ActionMenu';
import ActionMenuItem from '@/components/common/ActionMenuItem';

import { Header } from '@/popup/components/Header';
import { TokenSearch } from '@/popup/components/TokenSearch';
import { EmptyState } from '@/popup/components/EmptyState';
import { Footer } from '@/popup/components/Footer';

import type { AssetItem } from '@/types/asset';

import { useBatchTokenSelect } from '@/popup/hooks/useBatchTokenSelect';
import { usePriceAlerts } from '@/popup/hooks/usePriceAlerts';
import { useAutoScroll } from '@/popup/hooks/useAutoScroll';
import { useAssetType } from '@/popup/hooks/useAssetType';
import { useSkeletonLoading } from '@/popup/hooks/useSkeletonLoading';

import AssetSubItem from '@/popup/components/PopupHome/AssetItem';
import CheckBox from '@/popup/components/PopupHome/Checkbox';
import AlertDialog from '@/popup/components/PopupHome/AlertDialog';
import AssetListSkeleton from '@/popup/components/AssetListSkeleton';

export default function PopupContent() {
  const { t } = useTranslation('translation', { keyPrefix: 'popup.home.actionMenu' });
  const { t: tWarn } = useTranslation('translation', { keyPrefix: 'connectionWarning' });
  const navigate = useNavigate();
  const { assetType: modeType } = useAssetType();
  const [dataSource, setDataSourceState] = useState<ExchangeType>(defaultDataSource);
  const { showConnectionWarning } = useDataStatusDetail();
  const [warningDismissed, setWarningDismissed] = useState(false);

  useEffect(() => {
    if (!showConnectionWarning) {
      setWarningDismissed(false);
    }
  }, [showConnectionWarning, dataSource]);

  useEffect(() => {
    getDataSource().then(setDataSourceState).catch(() => {});

    const onStorageChange = (changes: Record<string, chrome.storage.StorageChange>, areaName: string) => {
      if (areaName !== 'local' || !changes.data_source?.newValue) return;
      setDataSourceState(changes.data_source.newValue as ExchangeType);
    };

    chrome.storage.onChanged.addListener(onStorageChange);
    return () => chrome.storage.onChanged.removeListener(onStorageChange);
  }, []);

  // 价格预警 hooks
  const { priceAlerts } = usePriceAlerts(modeType);

  // 获取资产价格数据
  const { tokens, countdown, setCountdown, isLoading, mutate } = usePriceFetcher();

  // 批量删除币种 hooks
  const { batchSelect, selectedTokens, removing, handleToggleToken, removeToken } = useBatchTokenSelect({
    mode: modeType,
    tokens,
    setCountdown,
    mutate
  });

  // 骨架屏 loading（切换类型 / 删除 / 新增）
  const { skeletonLoading } = useSkeletonLoading({
    tokens,
    removing,
    mutate
  });

  // 添加币种后自动滚动到底部
  const listRef = useAutoScroll(tokens);

  // Token 添加成功后的回调
  const handleTokenAdded = () => {
    setCountdown(10);
    mutate();
  };

  // 手动刷新
  const refreshData = () => {
    setCountdown(10);
    chrome.runtime.sendMessage({ type: 'REFRESH', payload: { falg: true } }, async response => {
      const toastType = response.success ? 'success' : 'error';
      toast[toastType](response?.msg, { duration: 2000 });
    });
  };

  // ActionMenu 状态
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);

  const [menuToken, setMenuToken] = useState<AssetItem | null>(null);

  const handleOpen = (e: React.MouseEvent<HTMLElement>, tokenItme: AssetItem) => {
    if (removing) return;
    setAnchorEl(e.currentTarget);
    setMenuToken(tokenItme);
  };

  // 关闭时重置样式，确保下次打开时重新计算
  const handleClose = () => {
    setAnchorEl(null);
    setMenuToken(null);
  };

  // 设置预警价格
  const [showPriceAlert, setShowPriceAlert] = useState(false);
  const [alertToken, setAlertToken] = useState<AssetItem | null>(null);

  const setPriceAlert = () => {
    if (!menuToken) return;
    setAlertToken(menuToken);
    setShowPriceAlert(true);
    handleClose();
  };

  // 点击 AlertBadge 唤起弹窗
  const handleAlertBadgeClick = (token: AssetItem) => {
    setAlertToken(token);
    setShowPriceAlert(true);
  };

  return (
    <>
      <div className="w-full h-full font-mono bg-background text-foreground shadow-2xl backdrop-blur-lg p-3 flex flex-col">
        <Header />

        <TokenSearch mode={modeType} tokens={tokens} onTokenAdded={handleTokenAdded} />

        {showConnectionWarning && !warningDismissed && (
          <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-2.5 text-[11px] leading-relaxed">
            <AlertTriangle size={15} className="mt-0.5 shrink-0 text-amber-500" />
            <div className="min-w-0 flex-1">
              <p className="text-foreground">{tWarn('message')}</p>
              <button
                type="button"
                onClick={() => navigate('/data-source', { state: { dataSource } })}
                className="mt-1 text-[11px] font-medium text-primary hover:underline cursor-pointer"
              >
                {tWarn('switchAction')}
              </button>
            </div>
            <button
              type="button"
              onClick={() => setWarningDismissed(true)}
              className="shrink-0 text-muted hover:text-foreground cursor-pointer"
              aria-label="Close"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {skeletonLoading ? (
          <AssetListSkeleton count={5} />
        ) : (
          <div ref={listRef} className="mt-5 overflow-auto flex-1 scrollbar-hide relative">
            {Array.isArray(tokens) && tokens.length > 0 ? (
              tokens.map((item: AssetItem) => {
                // 查找该币种对应的预警
                const alert = priceAlerts.find(a => a.symbol.toUpperCase() === item.symbol.toUpperCase());
                return (
                  <div key={item.id} className="flex items-center">
                    <CheckBox visible={batchSelect.showCheckboxes} checked={selectedTokens.has(item.symbol)} onChange={checked => handleToggleToken(item.symbol, checked)} />

                    <AssetSubItem removing={removing} dataInfo={item} exchange={dataSource} alertInfo={alert} onAlertClick={handleAlertBadgeClick} onMenuClick={handleOpen} />
                  </div>
                );
              })
            ) : (
              <EmptyState />
            )}
          </div>
        )}

        <Footer isLoading={isLoading} countdown={countdown} onRefresh={refreshData} batchSelect={batchSelect} />
      </div>

      {/* ActionMenu - 移到最外层 div 外面，避免影响父容器布局 */}
      <ActionMenu anchorEl={anchorEl} open={open} onClose={handleClose}>
        <ActionMenuItem onClick={setPriceAlert}>{t('priceAlert')}</ActionMenuItem>
        <ActionMenuItem
          danger
          onClick={() => {
            if (menuToken?.symbol) removeToken(menuToken?.symbol);
            handleClose();
          }}
        >
          {t('remove')}
        </ActionMenuItem>
      </ActionMenu>

      {/* 设计币种价格预警弹窗 */}
      <AlertDialog open={showPriceAlert} token={alertToken} onClose={() => setShowPriceAlert(false)} />
    </>
  );
}
