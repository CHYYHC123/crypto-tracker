export default {
  popup: {
    home: {
      header: {
        title: 'CandleTape',
        crypto: '暗号資産',
        stocks: '株式',
        dataSource: 'データソース ({{dataSource}})',
        globalPriceMonitor: '全体価格アラート',
        exportCoins: 'トークンをエクスポート',
        connectUs: 'お問い合わせ',
        language: '言語 ({{language}})',
        theme: 'テーマ',
        recommendedTools: 'おすすめツール',
        exportingData: 'データをエクスポート中...',
        exchange: {
          BN: 'BN 現物',
          BNFutures: 'BN 先物',
          OKX: 'OKX',
          Gate: 'Gate.io',
          HL: 'Hyperliquid',
          BNStock: 'Binance 株式'
        }
      },
      emptyState: {
        noTokens: 'トークンがありません',
        hint: 'トークンを追加して追跡を開始しましょう'
      },
      footer: {
        selectAll: 'すべて選択',
        cancelSelectAll: '選択を解除',
        cancel: 'キャンセル',
        delete: '削除 ({{count}})',
        select: '選択',
        refresh: '更新'
      },
      actionMenu: {
        priceAlert: '価格アラート',
        remove: '削除'
      },
      alertDialog: {
        titlePrefix: '',
        titleSuffix: '価格アラート',
        alertEnabled: '価格アラートを有効にしました',
        alertDisabled: '価格アラートを無効にしました',
        current: '現在価格：{{price}}',
        save: '保存',
        cancel: 'キャンセル'
      },
      priceAlert: {
        alertPrice: '価格',
        above: '以上',
        below: '以下',
        hint: '価格が到達したら通知します。0 で無効になります。'
      },
      tokenSearch: {
        addCrypto: '暗号資産を追加',
        addStock: '株式を追加',
        searchCryptoPlaceholder: 'シンボルを検索（例：BTC）',
        searchStockPlaceholder: 'ティッカーを検索（例：AAPL）',
        addBtn: '追加',
        maxReached: '追跡上限に達しました。解除するには管理者にお問い合わせください。',
        notSupported: '{{symbol}} はサポート対象外です',
        popularSuggestions: '人気の銘柄',
        assets: '資産'
      },
      addAsset: {
        tokenAlreadyExists: 'トークンはすでに存在します ⚠️',
        tokenAdded: 'トークンを追加しました',
        stockAlreadyExists: '株式はすでに存在します ⚠️',
        stockAdded: '株式を追加しました',
        failed: '資産の追加に失敗しました'
      }
    }
  },
  language: {
    title: '言語',
    options: {
      en: '英語',
      zh: '簡体字中国語',
      'zh-TW': '繁体字中国語',
      ja: '日本語',
      ko: '韓国語'
    },
    switched: '言語を {{language}} に切り替えました'
  },
  theme: {
    title: 'テーマ',
    switched: 'テーマを {{theme}} に切り替えました',
    options: {
      ctLight: 'ライト',
      ctLightDesc: 'ライトモード',
      ctDefault: 'ダーク',
      ctDefaultDesc: 'ダークモード',
      ctOcean: 'システム',
      ctOceanDesc: 'システム設定に従う'
    }
  },
  dataSource: {
    title: 'データソース',
    switched: 'データソースを {{name}} に切り替えました',
    spot: '(現物)',
    futures: '(先物)',
    needVpn: 'VPN 必要',
    noVpn: 'VPN 不要'
  },
  recommendedTools: {
    title: 'おすすめツール',
    notice: 'おすすめのネットワークツールです。紹介リンクから登録すると特典を受けられ、本プロジェクトの継続的な開発支援にもなります。',
    networkSectionTitle: 'ネットワーク・プライバシー',
    featuredBadge: 'おすすめ',
    visit: '開く',
    items: {
      peiqian: {
        name: 'Peiqian',
        desc: '高コスパで高速・安定したノード。日常利用や相場チェックに最適。'
      },
      mojie: {
        name: 'Mojie',
        desc: '有効期限なしの従量課金制。サブ回線やライトユースに便利。'
      },
      efan: {
        name: 'efan',
        desc: '複数地域の高速回線で安定接続。海外サービスも快適に利用可能。'
      },
      liangxinyun: {
        name: 'Liangxinyun',
        desc: '高信頼マルチキャリア接続で応答が速く、速度と価格のバランスが良好。'
      }
    }
  },
  connectionWarning: {
    message: 'ネットワークが不安定か、現在の地域ではこのデータソースが利用できません。データソースを切り替えてみてください。',
    switchAction: 'データソースを切り替え →'
  },
  connectUs: {
    title: 'お問い合わせ',
    email: {
      hint: 'ご質問やサポートが必要な場合は、お気軽にお問い合わせください。'
    },
    license: {
      label: 'ライセンスキー',
      placeholder: 'ライセンスキーを入力',
      hint: 'ライセンスキーを入力してプレミアム機能を有効にします。',
      saved: 'ライセンスキーを保存しました'
    },
    support: {
      title: 'プロジェクトを支援',
      desc: 'CandleTape を気に入っていただけましたら、プロジェクトのご支援をご検討ください。皆様のご支援が継続的な開発と成長につながります。',
      networkAddress: 'ネットワーク / アドレス',
      usdtNotice: '対応通貨のみ',
      networkNotice: '送金時は正しいネットワークを選択してください。'
    }
  },
  alertSettings: {
    title: '価格アラート',
    globalMonitor: '全体価格モニター',
    status: 'ステータス',
    enabled: '有効',
    disabled: '無効',
    bullishLabel: '上昇アラート（急騰）(%)',
    bearishLabel: '下落アラート（急落）(%)',
    trailingLabel: 'トレーリングモード(%)',
    trailingTooltip: 'トレーリングモード有効：初回通知後、しきい値が毎回 {{step}}% ずつ増加します。',
    alertSummaryBoth: 'いずれかの銘柄が >= {{bull}}% 上昇、または <= -{{bear}}% 下落したときに通知します。',
    alertSummaryBull: 'いずれかの銘柄が >= {{bull}}% 上昇したときに通知します。',
    alertSummaryBear: 'いずれかの銘柄が <= -{{bear}}% 下落したときに通知します。',
    saved: '全体アラート設定を保存しました',
    saveFailed: '設定の保存に失敗しました',
    cancel: 'キャンセル',
    save: '設定を保存'
  },
  assetLink: {
    openCrypto: '{{symbol}} を取引',
    openStock: '{{symbol}} を取引'
  },
  content: {
    home: {
      refresh: '更新'
    }
  },
  sidepanel: {
    interval: {
      '1m': '1分',
      '30m': '30分',
      '1h': '1時間',
      '1d': '1日',
      '1w': '1週'
    },
    ws: {
      disconnected: '切断されました · タップして再試行',
      reconnecting: '再接続中…'
    },
    assetInfo: {
      open: '始',
      high: '高',
      low: '安',
      close: '終',
      change: '騰落率',
      amplitude: '値幅'
    },
    note: {
      title: 'マイメモ',
      titleHint: '（個人メモ）',
      saved: '保存済み · {{time}}',
      saving: '保存中…',
      unsaved: '未保存',
      placeholder: 'トレードのメモをここに記入…',
      characters: '{{count}} 文字'
    }
  }
} as const;
