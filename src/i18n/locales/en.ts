export default {
  popup: {
    home: {
      header: {
        title: 'CandleTape',
        crypto: 'Crypto',
        stocks: 'Stocks',
        dataSource: 'Data Source ({{dataSource}})',
        globalPriceMonitor: 'Global Price Alert',
        exportCoins: 'Export Coins',
        connectUs: 'Contact Us',
        language: 'Language ({{language}})',
        theme:"Theme",
        recommendedTools: 'Recommended Tools',
        exportingData: 'Exporting data...',
        exchange: {
          BN: 'BN Spot',
          BNFutures: 'BN Futures',
          OKX: 'OKX',
          Gate: 'Gate.io',
          HL: 'Hyperliquid',
          BNStock: 'Binance Stock'
        }
      },
      emptyState: {
        noTokens: 'No tokens yet',
        hint: 'Add a token to get started'
      },
      footer: {
        selectAll: 'Select All',
        cancelSelectAll: 'Deselect All',
        cancel: 'Cancel',
        delete: 'Delete ({{count}})',
        select: 'Select',
        refresh: 'Refresh'
      },
      actionMenu: {
        priceAlert: 'Price Alert',
        remove: 'Remove'
      },
      alertDialog: {
        titlePrefix: '',
        titleSuffix: 'Price Alert',
        alertEnabled: 'Price alert enabled',
        alertDisabled: 'Price alert disabled',
        current: 'Current: {{price}}',
        save: 'Save',
        cancel: 'Cancel'
      },
      priceAlert: {
        alertPrice: 'Price',
        above: 'Above',
        below: 'Below',
        hint: 'Notify on price crossing. Set 0 to disable.'
      },
      tokenSearch: {
        addCrypto: 'Add Crypto',
        addStock: 'Add Stock',
        searchCryptoPlaceholder: 'Search Symbol (e.g. BTC)',
        searchStockPlaceholder: 'Search Symbol (e.g. AAPL)',
        addBtn: 'Add',
        maxReached: 'Max tracked cryptos reached. Contact admin to unlock.',
        notSupported: '{{symbol}} is not in the supported list',
        popularSuggestions: 'Popular Suggestions',
        assets: 'Assets'
      },
      addAsset: {
        tokenAlreadyExists: 'Token already exists ⚠️',
        tokenAdded: 'Token added successfully',
        stockAlreadyExists: 'Stock already exists ⚠️',
        stockAdded: 'Stock added successfully',
        failed: 'Failed to add asset'
      }
    }
  },
  language: {
    title: 'Language',
    options: {
      en: 'English',
      zh: 'Simplified Chinese',
      'zh-TW': 'Traditional Chinese',
      ja: 'Japanese',
      ko: 'Korean'
    },
    switched: 'Language switched to {{language}}'
  },
  theme: {
    title: 'Theme',
    switched: 'Theme switched to {{theme}}',
    options: {
      ctLight: 'Light',
      ctLightDesc: 'Light Mode',
      ctDefault: 'Dark',
      ctDefaultDesc: 'Dark Mode',
      ctOcean: 'System',
      ctOceanDesc: 'System Setting',
    }
  },
  dataSource: {
    title: 'Data Source',
    switched: 'Data source switched to {{name}}',
    spot: '(Spot)',
    futures: '(Futures)',
    needVpn: 'Need VPN',
    noVpn: 'No VPN'
  },
  recommendedTools: {
    title: 'Recommended Tools',
    notice: 'Here are curated network tools. Signing up via these referral links gives you perks and helps support ongoing maintenance.',
    networkSectionTitle: 'Network & Privacy',
    featuredBadge: 'Featured',
    visit: 'Open',
    items: {
      peiqian: {
        name: 'Peiqian',
        desc: 'Budget-friendly high-speed nodes for smooth browsing and market data access.'
      },
      mojie: {
        name: 'Mojie',
        desc: 'Pay-as-you-go traffic with no expiration, great for flexible or backup use.'
      },
      efan: {
        name: 'efan',
        desc: 'Reliable multi-region high-speed routes for seamless global access.'
      },
      liangxinyun: {
        name: 'Liangxinyun',
        desc: 'High-reliability multi-carrier routing with fast response and great value.'
      }
    }
  },
  connectionWarning: {
    message: 'Network unstable or this data source is unavailable in your region. Please try switching data sources.',
    switchAction: 'Switch Data Source →'
  },
  connectUs: {
    title: 'Contact Us',
    email: {
      hint: 'If you have any questions or need help, feel free to contact us.'
    },
    license: {
      label: 'License Key',
      placeholder: 'Enter your license key',
      hint: 'Enter your license key to activate premium features.',
      saved: 'License key saved successfully'
    },
    support: {
      title: 'Support the Project',
      desc: 'If you enjoy using CandleTape, consider supporting the project. Your support helps keep the project running and growing.',
      networkAddress: 'Network / Address',
      usdtNotice: 'Only supports',
      networkNotice: 'Please ensure you select the correct network when sending.'
    }
  },
  alertSettings: {
    title: 'Price Alerts',
    globalMonitor: 'Global Price Monitor',
    status: 'Status',
    enabled: 'ENABLED',
    disabled: 'DISABLED',
    bullishLabel: 'BULLISH ALERT (Upward Surge) (%)',
    bearishLabel: 'BEARISH ALERT (Downward Drop) (%)',
    trailingLabel: 'TRAILING MODE(%)',
    trailingTooltip: 'Trailing mode active: After first alert, threshold will increase by {{step}}% each time.',
    alertSummaryBoth: 'Alert me when any coin moves >= {{bull}}% or <= -{{bear}}%.',
    alertSummaryBull: 'Alert me when any coin moves >= {{bull}}%.',
    alertSummaryBear: 'Alert me when any coin moves <= -{{bear}}%.',
    saved: 'Global alerts setting saved',
    saveFailed: 'Failed to save settings',
    cancel: 'Cancel',
    save: 'Save Settings'
  },
  assetLink: {
    openCrypto: 'Trade {{symbol}}',
    openStock: 'Trade {{symbol}}'
  },
  content: {
    home: {
      refresh: 'Refresh'
    }
  },
  sidepanel: {
    interval: {
      '1m': '1m',
      '30m': '30m',
      '1h': '1h',
      '1d': '1D',
      '1w': '1W'
    },
    ws: {
      disconnected: 'Disconnected · Tap to retry',
      reconnecting: 'Reconnecting…'
    },
    assetInfo: {
      open: 'O',
      high: 'H',
      low: 'L',
      close: 'C',
      change: 'Chg',
      amplitude: 'Amp'
    },
    note: {
      title: 'My Note',
      titleHint: '(Personal notes)',
      saved: 'Saved · {{time}}',
      saving: 'Saving…',
      unsaved: 'Unsaved',
      placeholder: 'Write your trading notes here…',
      characters: '{{count}} characters'
    }
  }
} as const;
