export default {
  popup: {
    home: {
      header: {
        title: 'CandleTape',
        crypto: '加密貨幣',
        stocks: '股票',
        dataSource: '資料來源 ({{dataSource}})',
        globalPriceMonitor: '全域價格預警',
        exportCoins: '匯出代幣',
        connectUs: '聯絡我們',
        language: '語言 ({{language}})',
        theme: '主題',
        recommendedTools: '推薦工具',
        exportingData: '正在匯出資料...',
        exchange: {
          BN: '幣安現貨',
          BNFutures: '幣安合約',
          OKX: 'OKX',
          Gate: 'Gate.io',
          HL: 'Hyperliquid',
          BNStock: '幣安股票'
        }
      },
      emptyState: {
        noTokens: '尚無代幣',
        hint: '新增一個代幣開始追蹤'
      },
      footer: {
        selectAll: '全選',
        cancelSelectAll: '取消全選',
        cancel: '取消',
        delete: '刪除 ({{count}})',
        select: '選擇',
        refresh: '重新整理'
      },
      actionMenu: {
        priceAlert: '價格預警',
        remove: '刪除'
      },
      alertDialog: {
        titlePrefix: '',
        titleSuffix: '價格預警',
        alertEnabled: '價格預警已啟用',
        alertDisabled: '價格預警已停用',
        current: '目前價格：{{price}}',
        save: '儲存',
        cancel: '取消'
      },
      priceAlert: {
        alertPrice: '價格',
        above: '高於',
        below: '低於',
        hint: '價格突破時通知。設為 0 則停用。'
      },
      tokenSearch: {
        addCrypto: '新增代幣',
        addStock: '新增股票',
        searchCryptoPlaceholder: '搜尋代幣（如 BTC）',
        searchStockPlaceholder: '搜尋股票代碼（如 AAPL）',
        addBtn: '新增',
        maxReached: '已達到追蹤上限，請聯絡管理員解鎖。',
        notSupported: '{{symbol}} 不在支援的列表中',
        popularSuggestions: '熱門推薦',
        assets: '資產'
      },
      addAsset: {
        tokenAlreadyExists: '代幣已存在 ⚠️',
        tokenAdded: '代幣新增成功',
        stockAlreadyExists: '股票已存在 ⚠️',
        stockAdded: '股票新增成功',
        failed: '新增資產失敗'
      }
    }
  },
  language: {
    title: '語言',
    options: {
      en: '英語',
      zh: '簡體中文',
      'zh-TW': '繁體中文',
      ja: '日語',
      ko: '韓語'
    },
    switched: '語言已切換為 {{language}}'
  },
  theme: {
    title: '主題',
    switched: '主題已切換為 {{theme}}',
    options: {
      ctLight: '淺色',
      ctLightDesc: '開啟淺色模式',
      ctDefault: '深色',
      ctDefaultDesc: '開啟深色模式',
      ctOcean: '系統',
      ctOceanDesc: '跟隨系統設定'
    }
  },
  dataSource: {
    title: '資料來源',
    switched: '資料來源已切換為 {{name}}',
    spot: '(現貨)',
    futures: '(合約)',
    needVpn: '需要 VPN',
    noVpn: '無需 VPN'
  },
  recommendedTools: {
    title: '推薦工具',
    notice: '以下為常用網路工具推薦，透過邀請連結註冊可享專屬優惠，同時也能支持本專案持續維護。',
    networkSectionTitle: '網路與隱私',
    featuredBadge: '推薦',
    visit: '前往',
    items: {
      peiqian: {
        name: '賠錢機場',
        desc: '高性價比高速穩定節點，適合日常瀏覽與行情存取。'
      },
      mojie: {
        name: '魔戒 (Mojie)',
        desc: '按量付費不限時長，靈活輕便，適合備用或低頻使用。'
      },
      efan: {
        name: 'efan',
        desc: '多地區高速線路，連線穩定，存取海外服務更流暢。'
      },
      liangxinyun: {
        name: '良心雲',
        desc: '四網高可靠互聯，回應迅速，兼顧速度與性價比。'
      }
    }
  },
  connectionWarning: {
    message: '目前網路不佳或所在地區不支援此資料來源，請嘗試切換資料來源。',
    switchAction: '切換資料來源 →'
  },
  connectUs: {
    title: '聯絡我們',
    email: {
      hint: '如有任何問題或需要協助，歡迎隨時聯絡我們。'
    },
    license: {
      label: '授權碼',
      placeholder: '請輸入授權碼',
      hint: '輸入授權碼以啟用進階功能。',
      saved: '授權碼儲存成功'
    },
    support: {
      title: '支持專案',
      desc: '如果您喜歡使用 CandleTape，歡迎支持本專案。您的支持將幫助專案持續營運與成長。',
      networkAddress: '網路 / 地址',
      usdtNotice: '僅支援',
      networkNotice: '發送時請確保選擇正確的網路。'
    }
  },
  alertSettings: {
    title: '價格預警',
    globalMonitor: '全域價格監控',
    status: '狀態',
    enabled: '已啟用',
    disabled: '已停用',
    bullishLabel: '漲幅預警（上漲）(%)',
    bearishLabel: '跌幅預警（下跌）(%)',
    trailingLabel: '追蹤模式(%)',
    trailingTooltip: '追蹤模式已啟用：首次觸發預警後，每次門檻將增加 {{step}}%。',
    alertSummaryBoth: '當任意幣種漲幅 >= {{bull}}% 或跌幅 <= -{{bear}}% 時提醒我。',
    alertSummaryBull: '當任意幣種漲幅 >= {{bull}}% 時提醒我。',
    alertSummaryBear: '當任意幣種跌幅 <= -{{bear}}% 時提醒我。',
    saved: '全域預警設定已儲存',
    saveFailed: '儲存設定失敗',
    cancel: '取消',
    save: '儲存設定'
  },
  assetLink: {
    openCrypto: '交易 {{symbol}}',
    openStock: '交易 {{symbol}}'
  },
  content: {
    home: {
      refresh: '重新整理'
    }
  },
  sidepanel: {
    interval: {
      '1m': '1分\n鐘',
      '30m': '30分\n鐘',
      '1h': '1小\n時',
      '1d': '1\n天',
      '1w': '1\n週'
    },
    ws: {
      disconnected: '連線已中斷 · 點擊重試',
      reconnecting: '重新連線中…'
    },
    assetInfo: {
      open: '開',
      high: '高',
      low: '低',
      close: '收',
      change: '漲跌幅',
      amplitude: '振幅'
    },
    note: {
      title: '我的備註',
      titleHint: '（個人備註）',
      saved: '已儲存 · {{time}}',
      saving: '儲存中…',
      unsaved: '未儲存',
      placeholder: '在此記錄交易想法…',
      characters: '{{count}} 字'
    }
  }
} as const;
