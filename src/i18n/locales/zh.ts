export default {
  popup: {
    home: {
      header: {
        title: 'CandleTape', // 品牌名保持英文
        crypto: '加密货币',
        stocks: '股票',
        dataSource: '数据源 ({{dataSource}})',
        globalPriceMonitor: '全局价格预警',
        exportCoins: '导出代币',
        connectUs: '联系我们',
        language: '语言 ({{language}})',
        theme: '主题',
        recommendedTools: '推荐工具',
        exportingData: '正在导出数据...',
        exchange: {
          BN: '币安现货',
          BNFutures: '币安合约',
          OKX: 'OKX',
          Gate: 'Gate.io',
          HL: 'Hyperliquid',
          BNStock: '币安股票'
        }
      },
      emptyState: {
        noTokens: '暂无代币',
        hint: '添加一个代币开始追踪'
      },
      footer: {
        selectAll: '全选',
        cancelSelectAll: '取消全选',
        cancel: '取消',
        delete: '删除 ({{count}})',
        select: '选择',
        refresh: '刷新'
      },
      actionMenu: {
        priceAlert: '价格预警',
        remove: '删除'
      },
      alertDialog: {
        titlePrefix: '',
        titleSuffix: '价格预警',
        alertEnabled: '价格预警已启用',
        alertDisabled: '价格预警已禁用',
        current: '当前价格：{{price}}',
        save: '保存',
        cancel: '取消'
      },
      priceAlert: {
        alertPrice: '价格',
        above: '高于',
        below: '低于',
        hint: '价格突破时通知。设为 0 则禁用。'
      },
      tokenSearch: {
        addCrypto: '添加代币',
        addStock: '添加股票',
        searchCryptoPlaceholder: '搜索代币（如 BTC）',
        searchStockPlaceholder: '搜索股票代码（如 AAPL）',
        addBtn: '添加',
        maxReached: '已达到追踪上限，请联系管理员解锁。',
        notSupported: '{{symbol}} 不在支持的列表中',
        popularSuggestions: '热门推荐',
        assets: '资产'
      },
      addAsset: {
        tokenAlreadyExists: '代币已存在 ⚠️',
        tokenAdded: '代币添加成功',
        stockAlreadyExists: '股票已存在 ⚠️',
        stockAdded: '股票添加成功',
        failed: '添加资产失败'
      }
    }
  },
  language: {
    title: '语言',
    options: {
      en: 'English',
      zh: '简体中文',
      'zh-TW': '繁体中文',
      ja: '日语',
      ko: '韩语'
    },
    switched: '语言已切换为 {{language}}'
  },
  theme: {
    title: '主题',
    switched: '主题已切换为 {{theme}}',
    options: {
      ctLight: '浅色',
      ctLightDesc: '开启浅色模式',
      ctDefault: '深色',
      ctDefaultDesc: '开启深色模式',
      ctOcean: '系统',
      ctOceanDesc: '跟随系统设置'
    }
  },
  dataSource: {
    title: '数据源',
    switched: '数据源已切换为 {{name}}',
    spot: '(现货)',
    futures: '(合约)',
    needVpn: '需要 VPN',
    noVpn: '无需 VPN'
  },
  recommendedTools: {
    title: '推荐工具',
    notice: '以下为常用网络工具推荐，通过邀请链接注册可享专属优惠，同时也能支持本项目持续维护。',
    networkSectionTitle: '网络与隐私',
    featuredBadge: '推荐',
    visit: '前往',
    items: {
      peiqian: {
        name: '赔钱机场',
        desc: '高性价比高速稳定节点，适合日常浏览与行情访问。'
      },
      mojie: {
        name: '魔戒 (Mojie)',
        desc: '按量付费不限时长，灵活轻便，适合备用或低频使用。'
      },
      efan: {
        name: 'efan',
        desc: '多地区高速线路，连接稳定，访问海外服务更流畅。'
      },
      liangxinyun: {
        name: '良心云',
        desc: '四网高可靠互联，响应迅速，兼顾速度与性价比。'
      }
    }
  },
  connectionWarning: {
    message: '当前网络不佳或所在地区不支持该数据源，请尝试切换数据源。',
    switchAction: '切换数据源 →'
  },
  connectUs: {
    title: '联系我们',
    email: {
      hint: '如有任何问题或需要帮助，请随时联系我们。'
    },
    license: {
      label: '授权码',
      placeholder: '请输入授权码',
      hint: '输入授权码以激活高级功能。',
      saved: '授权码保存成功'
    },
    support: {
      title: '支持项目',
      desc: '如果您喜欢使用 CandleTape，欢迎支持本项目。您的支持将帮助项目持续运营与成长。',
      networkAddress: '网络 / 地址',
      usdtNotice: '仅支持',
      networkNotice: '发送时请确保选择正确的网络。'
    }
  },
  alertSettings: {
    title: '价格预警',
    globalMonitor: '全局价格监控',
    status: '状态',
    enabled: '已启用',
    disabled: '已禁用',
    bullishLabel: '涨幅预警（上涨）(%)',
    bearishLabel: '跌幅预警（下跌）(%)',
    trailingLabel: '追踪模式(%)',
    trailingTooltip: '追踪模式已启用：首次触发预警后，每次阈值将增加 {{step}}%。',
    alertSummaryBoth: '当任意币种涨幅 >= {{bull}}% 或跌幅 <= -{{bear}}% 时提醒我。',
    alertSummaryBull: '当任意币种涨幅 >= {{bull}}% 时提醒我。',
    alertSummaryBear: '当任意币种跌幅 <= -{{bear}}% 时提醒我。',
    saved: '全局预警设置已保存',
    saveFailed: '保存设置失败',
    cancel: '取消',
    save: '保存设置'
  },
  assetLink: {
    openCrypto: '交易 {{symbol}}',
    openStock: '交易 {{symbol}}'
  },
  content: {
    home: {
      refresh: '刷新'
    }
  },
  sidepanel: {
    interval: {
      '1m': '1分\n钟',
      '30m': '30分\n钟',
      '1h': '1小\n时',
      '1d': '1\n天',
      '1w': '1\n周'
    },
    ws: {
      disconnected: '连接已断开 · 点击重试',
      reconnecting: '重连中…'
    },
    assetInfo: {
      open: '开',
      high: '高',
      low: '低',
      close: '收',
      change: '涨跌幅',
      amplitude: '振幅'
    },
    note: {
      title: '我的备注',
      titleHint: '（个人备注）',
      saved: '已保存 · {{time}}',
      saving: '保存中…',
      unsaved: '未保存',
      placeholder: '在此记录交易想法…',
      characters: '{{count}} 字'
    }
  }
} as const;
