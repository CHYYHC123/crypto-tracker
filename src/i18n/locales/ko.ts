export default {
  popup: {
    home: {
      header: {
        title: 'CandleTape',
        crypto: '암호화폐',
        stocks: '주식',
        dataSource: '데이터 소스 ({{dataSource}})',
        globalPriceMonitor: '전체 가격 알림',
        exportCoins: '토큰 내보내기',
        connectUs: '문의하기',
        language: '언어 ({{language}})',
        theme: '테마',
        recommendedTools: '추천 도구',
        exportingData: '데이터 내보내는 중...',
        exchange: {
          BN: 'BN 현물',
          BNFutures: 'BN 선물',
          OKX: 'OKX',
          Gate: 'Gate.io',
          HL: 'Hyperliquid',
          BNStock: 'Binance 주식'
        }
      },
      emptyState: {
        noTokens: '토큰이 없습니다',
        hint: '토큰을 추가하여 추적을 시작하세요'
      },
      footer: {
        selectAll: '전체 선택',
        cancelSelectAll: '선택 해제',
        cancel: '취소',
        delete: '삭제 ({{count}})',
        select: '선택',
        refresh: '새로고침'
      },
      actionMenu: {
        priceAlert: '가격 알림',
        remove: '삭제'
      },
      alertDialog: {
        titlePrefix: '',
        titleSuffix: '가격 알림',
        alertEnabled: '가격 알림이 활성화되었습니다',
        alertDisabled: '가격 알림이 비활성화되었습니다',
        current: '현재가: {{price}}',
        save: '저장',
        cancel: '취소'
      },
      priceAlert: {
        alertPrice: '가격',
        above: '이상',
        below: '이하',
        hint: '가격 도달 시 알림을 보냅니다. 0으로 설정하면 비활성화됩니다.'
      },
      tokenSearch: {
        addCrypto: '암호화폐 추가',
        addStock: '주식 추가',
        searchCryptoPlaceholder: '심볼 검색 (예: BTC)',
        searchStockPlaceholder: '티커 검색 (예: AAPL)',
        addBtn: '추가',
        maxReached: '최대 추적 한도에 도달했습니다. 잠금 해제하려면 관리자에게 문의하세요.',
        notSupported: '{{symbol}}은(는) 지원 목록에 없습니다',
        popularSuggestions: '인기 추천',
        assets: '자산'
      },
      addAsset: {
        tokenAlreadyExists: '이미 존재하는 토큰입니다 ⚠️',
        tokenAdded: '토큰이 추가되었습니다',
        stockAlreadyExists: '이미 존재하는 주식입니다 ⚠️',
        stockAdded: '주식이 추가되었습니다',
        failed: '자산 추가에 실패했습니다'
      }
    }
  },
  language: {
    title: '언어',
    options: {
      en: '영어',
      zh: '중국어 간체',
      'zh-TW': '중국어 번체',
      ja: '일본어',
      ko: '한국어'
    },
    switched: '언어가 {{language}}(으)로 변경되었습니다'
  },
  theme: {
    title: '테마',
    switched: '테마가 {{theme}}(으)로 변경되었습니다',
    options: {
      ctLight: '라이트',
      ctLightDesc: '라이트 모드',
      ctDefault: '다크',
      ctDefaultDesc: '다크 모드',
      ctOcean: '시스템',
      ctOceanDesc: '시스템 설정 따르기'
    }
  },
  dataSource: {
    title: '데이터 소스',
    switched: '데이터 소스가 {{name}}(으)로 변경되었습니다',
    spot: '(현물)',
    futures: '(선물)',
    needVpn: 'VPN 필요',
    noVpn: 'VPN 불필요'
  },
  recommendedTools: {
    title: '추천 도구',
    notice: '자주 사용하는 네트워크 도구 추천입니다. 초대 링크로 가입하시면 혜택을 받을 수 있으며 프로젝트 유지보수에도 도움이 됩니다.',
    networkSectionTitle: '네트워크 및 개인정보',
    featuredBadge: '추천',
    visit: '이동',
    items: {
      peiqian: {
        name: 'Peiqian',
        desc: '가성비 좋은 고속 안정 노드로 일상 브라우징과 시세 조회에 적합합니다.'
      },
      mojie: {
        name: 'Mojie',
        desc: '기간 제한 없는 종량제 요금으로 백업용이나 가벼운 사용에 편리합니다.'
      },
      efan: {
        name: 'efan',
        desc: '다지역 고속 회선으로 안정적인 연결과 쾌적한 해외 서비스 이용을 지원합니다.'
      },
      liangxinyun: {
        name: 'Liangxinyun',
        desc: '고신뢰 멀티 회선 연동으로 빠른 응답 속도와 뛰어난 가성비를 제공합니다.'
      }
    }
  },
  connectionWarning: {
    message: '네트워크 상태가 불안정하거나 현재 지역에서 지원하지 않는 데이터 소스입니다. 다른 데이터 소스로 전환해 보세요.',
    switchAction: '데이터 소스 전환 →'
  },
  connectUs: {
    title: '문의하기',
    email: {
      hint: '궁금한 점이나 도움이 필요하시면 언제든 문의해 주세요.'
    },
    license: {
      label: '라이선스 키',
      placeholder: '라이선스 키 입력',
      hint: '라이선스 키를 입력하여 프리미엄 기능을 활성화하세요.',
      saved: '라이선스 키가 저장되었습니다'
    },
    support: {
      title: '프로젝트 후원',
      desc: 'CandleTape가 마음에 드셨다면 프로젝트 후원을 고려해 주세요. 여러분의 후원은 지속적인 운영과 발전에 큰 힘이 됩니다.',
      networkAddress: '네트워크 / 주소',
      usdtNotice: '지원 자산',
      networkNotice: '전송 시 올바른 네트워크를 선택했는지 꼭 확인해 주세요.'
    }
  },
  alertSettings: {
    title: '가격 알림',
    globalMonitor: '전체 가격 모니터',
    status: '상태',
    enabled: '활성화됨',
    disabled: '비활성화됨',
    bullishLabel: '상승 알림 (급등) (%)',
    bearishLabel: '하락 알림 (급락) (%)',
    trailingLabel: '트레일링 모드(%)',
    trailingTooltip: '트레일링 모드 활성화: 첫 알림 이후 매번 기준치가 {{step}}%씩 증가합니다.',
    alertSummaryBoth: '코인이 >= {{bull}}% 상승하거나 <= -{{bear}}% 하락할 때 알림을 보냅니다.',
    alertSummaryBull: '코인이 >= {{bull}}% 상승할 때 알림을 보냅니다.',
    alertSummaryBear: '코인이 <= -{{bear}}% 하락할 때 알림을 보냅니다.',
    saved: '전체 알림 설정이 저장되었습니다',
    saveFailed: '설정 저장에 실패했습니다',
    cancel: '취소',
    save: '설정 저장'
  },
  assetLink: {
    openCrypto: '{{symbol}} 거래',
    openStock: '{{symbol}} 거래'
  },
  content: {
    home: {
      refresh: '새로고침'
    }
  },
  sidepanel: {
    interval: {
      '1m': '1분',
      '30m': '30분',
      '1h': '1시간',
      '1d': '1일',
      '1w': '1주'
    },
    ws: {
      disconnected: '연결 끊김 · 탭하여 재시도',
      reconnecting: '재연결 중…'
    },
    assetInfo: {
      open: '시',
      high: '고',
      low: '저',
      close: '종',
      change: '등락률',
      amplitude: '변동폭'
    },
    note: {
      title: '내 메모',
      titleHint: '(개인 메모)',
      saved: '저장됨 · {{time}}',
      saving: '저장 중…',
      unsaved: '저장 안 됨',
      placeholder: '여기에 트레이딩 메모를 작성하세요…',
      characters: '{{count}}자'
    }
  }
} as const;
