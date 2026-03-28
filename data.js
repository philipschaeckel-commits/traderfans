// ============================================================
// TRADERS
// ============================================================
const TRADERS = [
  {
    id: 'trader-1',
    displayName: 'AlphaKapital',
    username: 'alphakapital',
    initials: 'AK',
    avatarColor: '#10b981',
    coverColor: 'linear-gradient(135deg, #064e3b 0%, #065f46 50%, #047857 100%)',
    bio: 'Crypto & Macro Trader seit 2017. Fokus auf BTC, ETH und Large-Cap Altcoins. Technische Analyse kombiniert mit On-Chain Daten.',
    verified: true,
    featured: true,
    assetClasses: ['crypto'],
    subscriberCount: 2847,
    stats: {
      winRate: 74,
      avgROI: 18.4,
      monthlyReturn: 24.3,
      totalSignals: 312,
      maxDrawdown: -12.4,
      sharpeRatio: 2.1
    },
    tiers: [
      { tier: 'free', label: 'Free', price: 0, features: ['Öffentliche Updates', 'Wochenzusammenfassung'] },
      { tier: 'premium', label: 'Premium', price: 29, features: ['Alle Signale (Entry/Target/SL)', 'Tägliche Analysen', 'Portfolio-Updates'] },
      { tier: 'vip', label: 'VIP', price: 79, features: ['Premium-Inhalte', '1:1 Telegram-Gruppe', 'Früh-Zugang zu Signalen', 'Monatliches Q&A Live'] }
    ]
  },
  {
    id: 'trader-2',
    displayName: 'StockSurfer',
    username: 'stocksurfer',
    initials: 'SS',
    avatarColor: '#6366f1',
    coverColor: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #3730a3 100%)',
    bio: 'US-Aktien Spezialist. Growth & Momentum Strategie. Schwerpunkt Tech, Biotech und Optionen auf Large Caps.',
    verified: true,
    featured: true,
    assetClasses: ['stocks', 'options'],
    subscriberCount: 1923,
    stats: {
      winRate: 68,
      avgROI: 24.7,
      monthlyReturn: 11.2,
      totalSignals: 198,
      maxDrawdown: -18.2,
      sharpeRatio: 1.7
    },
    tiers: [
      { tier: 'free', label: 'Free', price: 0, features: ['Wöchentlicher Watchlist-Update', 'Marktkommentare'] },
      { tier: 'premium', label: 'Premium', price: 39, features: ['Alle Trade-Alerts', 'Optionsstrategien', 'Earnings-Previews'] },
      { tier: 'vip', label: 'VIP', price: 99, features: ['Premium-Inhalte', 'Discord VIP-Kanal', 'Live Trading Sessions'] }
    ]
  },
  {
    id: 'trader-3',
    displayName: 'ForexFox',
    username: 'forexfox',
    initials: 'FF',
    avatarColor: '#f59e0b',
    coverColor: 'linear-gradient(135deg, #451a03 0%, #78350f 50%, #92400e 100%)',
    bio: 'Forex & Commodity Trader. Spezialisiert auf EUR/USD, GBP/USD und Gold. Swing-Trading mit klarem Risikomanagement.',
    verified: true,
    featured: false,
    assetClasses: ['forex', 'futures'],
    subscriberCount: 1105,
    stats: {
      winRate: 71,
      avgROI: 6.2,
      monthlyReturn: 8.9,
      totalSignals: 441,
      maxDrawdown: -8.1,
      sharpeRatio: 2.4
    },
    tiers: [
      { tier: 'free', label: 'Free', price: 0, features: ['Tägliche Marktübersicht', 'Wöchentliche Bias'] },
      { tier: 'premium', label: 'Premium', price: 19, features: ['Alle FX-Signale', 'Commodity Trades', 'Economic Calendar Highlights'] },
      { tier: 'vip', label: 'VIP', price: 49, features: ['Premium-Inhalte', 'Telegram-Benachrichtigungen', 'Backtesting-Reports'] }
    ]
  },
  {
    id: 'trader-4',
    displayName: 'DeFi Degen',
    username: 'defidegen',
    initials: 'DD',
    avatarColor: '#ec4899',
    coverColor: 'linear-gradient(135deg, #4a044e 0%, #701a75 50%, #86198f 100%)',
    bio: 'DeFi & Altcoin Spezialist. On-Chain Analyst. Frühe Positionen in neuen Protokollen und Layer-2 Tokens.',
    verified: false,
    featured: false,
    assetClasses: ['crypto'],
    subscriberCount: 634,
    stats: {
      winRate: 61,
      avgROI: 41.2,
      monthlyReturn: 32.1,
      totalSignals: 89,
      maxDrawdown: -34.5,
      sharpeRatio: 1.2
    },
    tiers: [
      { tier: 'free', label: 'Free', price: 0, features: ['Alpha-Leaks (verzögert)', 'Wöchentlicher DeFi-Digest'] },
      { tier: 'premium', label: 'Premium', price: 49, features: ['Early Alpha', 'Neue Protokoll-Alerts', 'Airdrop-Tracking'] },
      { tier: 'vip', label: 'VIP', price: 129, features: ['Premium-Inhalte', 'Privater Telegram-Kanal', 'Whitelist-Zugang'] }
    ]
  },
  {
    id: 'trader-5',
    displayName: 'MacroMind',
    username: 'macromind',
    initials: 'MM',
    avatarColor: '#0ea5e9',
    coverColor: 'linear-gradient(135deg, #0c1445 0%, #1e3a8a 50%, #1d4ed8 100%)',
    bio: 'Makroökonomischer Analyst. Bonds, Indices und FX basierend auf geldpolitischen Zyklen und Fundamentaldaten.',
    verified: true,
    featured: true,
    assetClasses: ['stocks', 'forex', 'futures'],
    subscriberCount: 3201,
    stats: {
      winRate: 66,
      avgROI: 12.8,
      monthlyReturn: 9.4,
      totalSignals: 156,
      maxDrawdown: -9.7,
      sharpeRatio: 1.9
    },
    tiers: [
      { tier: 'free', label: 'Free', price: 0, features: ['Monatlicher Makro-Report', 'Twitter/X Updates'] },
      { tier: 'premium', label: 'Premium', price: 35, features: ['Wöchentliche Deep-Dives', 'Trade-Ideen', 'Intermarket-Analysen'] },
      { tier: 'vip', label: 'VIP', price: 89, features: ['Premium-Inhalte', 'Monatliches Webinar', 'Direkter Kontakt'] }
    ]
  },
  {
    id: 'trader-6',
    displayName: 'OptionOmega',
    username: 'optionomega',
    initials: 'OO',
    avatarColor: '#14b8a6',
    coverColor: 'linear-gradient(135deg, #042f2e 0%, #134e4a 50%, #115e59 100%)',
    bio: 'Options Flow Trader. Unusually Options Activity, Theta-Strategien und Event-Driven Trades auf US Large Caps.',
    verified: true,
    featured: false,
    assetClasses: ['options', 'stocks'],
    subscriberCount: 987,
    stats: {
      winRate: 72,
      avgROI: 19.3,
      monthlyReturn: 15.7,
      totalSignals: 223,
      maxDrawdown: -14.2,
      sharpeRatio: 2.0
    },
    tiers: [
      { tier: 'free', label: 'Free', price: 0, features: ['Wöchentlicher Options Flow Report', 'Dark Pool Highlights'] },
      { tier: 'premium', label: 'Premium', price: 45, features: ['Alle Options Alerts', 'Strike & Expiry Details', 'Flow Dashboard'] },
      { tier: 'vip', label: 'VIP', price: 110, features: ['Premium-Inhalte', 'Live Flow Alerts', 'Tägliche Briefings'] }
    ]
  }
];

// ============================================================
// POSTS
// ============================================================
const POSTS = [
  {
    id: 'post-1',
    traderId: 'trader-1',
    type: 'signal',
    tier: 'premium',
    title: 'BTC/USD Long Setup',
    body: 'Bitcoin befindet sich an einem kritischen Support-Level. RSI oversold auf dem 4H Chart, bullische Divergenz erkennbar. Einstieg bei aktuellem Niveau mit engem Stop.',
    createdAt: '2026-03-28T08:30:00Z',
    likes: 284,
    comments: 47,
    signal: {
      asset: 'BTC/USD',
      direction: 'long',
      entryPrice: 61200,
      targetPrice: 72500,
      stopLoss: 58800,
      timeframe: '4H',
      status: 'open'
    }
  },
  {
    id: 'post-2',
    traderId: 'trader-1',
    type: 'analysis',
    tier: 'premium',
    title: 'BTC Weekly Outlook – Bullish Divergence',
    body: 'Der Wochenabschluss war stärker als erwartet. Trotz negativem Newsflow hält BTC über der 60K-Marke. On-Chain zeigt Akkumulation durch Wallets >1000 BTC. Bias bleibt bullisch für Q2.',
    createdAt: '2026-03-27T18:00:00Z',
    likes: 412,
    comments: 63
  },
  {
    id: 'post-3',
    traderId: 'trader-1',
    type: 'portfolio',
    tier: 'vip',
    title: 'Portfolio Update März',
    body: 'Monatliches Portfolio-Update: +24.3% im März. BTC Long läuft, ETH Position wurde bei +31% geschlossen. Cash-Quote aktuell bei 15% für neue Opportunitäten.',
    createdAt: '2026-03-26T12:00:00Z',
    likes: 198,
    comments: 34,
    portfolio: { value: 284000, change: 24.3, positions: 8 }
  },
  {
    id: 'post-4',
    traderId: 'trader-1',
    type: 'update',
    tier: 'free',
    title: null,
    body: 'Markt sieht aktuell sehr interessant aus. Haltet die 62K Zone bei BTC im Auge – wenn wir da schließen heute, wäre das sehr bullisch. Update folgt.',
    createdAt: '2026-03-28T10:15:00Z',
    likes: 156,
    comments: 28
  },
  {
    id: 'post-5',
    traderId: 'trader-2',
    type: 'signal',
    tier: 'premium',
    title: 'NVDA Long – Earnings Play',
    body: 'NVDA vor Earnings: Optionsmarkt preist +/-8% ein. Ich erwarte Beat. Calls mit 2-Wochen-Laufzeit als spekulativer Trade. Kleiner Positionssize!',
    createdAt: '2026-03-27T14:00:00Z',
    likes: 321,
    comments: 58,
    signal: {
      asset: 'NVDA',
      direction: 'long',
      entryPrice: 875,
      targetPrice: 960,
      stopLoss: 840,
      timeframe: '1D',
      status: 'open'
    }
  },
  {
    id: 'post-6',
    traderId: 'trader-2',
    type: 'analysis',
    tier: 'premium',
    title: 'Tech Sector: KI-Boom 2.0?',
    body: 'Nach dem KI-Hype von 2023/24 sehen wir jetzt die nächste Welle. CapEx-Ausgaben von Hyperscalern auf Rekordhoch. Nvidia, TSMC, ASML – die Picks und Schaufeln des KI-Zeitalters.',
    createdAt: '2026-03-26T09:00:00Z',
    likes: 534,
    comments: 87
  },
  {
    id: 'post-7',
    traderId: 'trader-3',
    type: 'signal',
    tier: 'premium',
    title: 'EUR/USD Short',
    body: 'Makro spricht klar für USD-Stärke. Fed hawkish, EZB dovish. Short bei aktuellem Level mit Ziel 1.0680.',
    createdAt: '2026-03-28T07:00:00Z',
    likes: 143,
    comments: 22,
    signal: {
      asset: 'EUR/USD',
      direction: 'short',
      entryPrice: 1.0820,
      targetPrice: 1.0680,
      stopLoss: 1.0900,
      timeframe: '1D',
      status: 'open'
    }
  },
  {
    id: 'post-8',
    traderId: 'trader-3',
    type: 'signal',
    tier: 'premium',
    title: 'Gold Long – Safe Haven Bid',
    body: 'Gold bricht aus einer 6-Monats-Konsolidierung aus. Geopolitische Risiken + Dollarschwäche = perfekter Sturm für XAU. Target: 2.450.',
    createdAt: '2026-03-25T11:00:00Z',
    likes: 267,
    comments: 41,
    signal: {
      asset: 'XAU/USD',
      direction: 'long',
      entryPrice: 2310,
      targetPrice: 2450,
      stopLoss: 2260,
      timeframe: '1W',
      status: 'open'
    }
  },
  {
    id: 'post-9',
    traderId: 'trader-5',
    type: 'analysis',
    tier: 'premium',
    title: 'Fed Pivot: Was bedeutet das für Märkte?',
    body: 'Die Fed signalisiert zwei Cuts für 2026. Historisch bullisch für Risk Assets, Emerging Markets und Gold. Bonds könnten Rallystart sehen. Meine Erwartungen für die nächsten 6 Monate.',
    createdAt: '2026-03-27T16:30:00Z',
    likes: 678,
    comments: 112
  },
  {
    id: 'post-10',
    traderId: 'trader-5',
    type: 'signal',
    tier: 'premium',
    title: 'S&P 500 Index Long',
    body: 'Makro-Setup verbessert sich. Soft landing Szenario wahrscheinlicher. SPX Long mit mittelfristigem Zeithorizont.',
    createdAt: '2026-03-26T08:00:00Z',
    likes: 445,
    comments: 67,
    signal: {
      asset: 'SPX',
      direction: 'long',
      entryPrice: 5180,
      targetPrice: 5650,
      stopLoss: 4980,
      timeframe: '1W',
      status: 'open'
    }
  }
];

// ============================================================
// USER SUBSCRIPTIONS (simuliert eingeloggter User)
// ============================================================
const USER_SUBSCRIPTIONS = [
  { traderId: 'trader-1', tier: 'premium', since: '2025-11-01' },
  { traderId: 'trader-3', tier: 'premium', since: '2026-01-15' },
  { traderId: 'trader-5', tier: 'free',    since: '2026-02-20' }
];

// ============================================================
// MARKET TICKER DATA
// ============================================================
const TICKER_DATA = [
  { symbol: 'BTC/USD', price: '61,284', change: '+2.4%', up: true },
  { symbol: 'ETH/USD', price: '3,012',  change: '+1.8%', up: true },
  { symbol: 'EUR/USD', price: '1.0824', change: '-0.3%', up: false },
  { symbol: 'GBP/USD', price: '1.2641', change: '+0.1%', up: true },
  { symbol: 'XAU/USD', price: '2,318',  change: '+0.7%', up: true },
  { symbol: 'S&P 500', price: '5,204',  change: '+0.5%', up: true },
  { symbol: 'NVDA',    price: '878.40', change: '+3.1%', up: true },
  { symbol: 'AAPL',    price: '172.30', change: '-0.4%', up: false },
  { symbol: 'SOL/USD', price: '148.60', change: '+4.2%', up: true },
  { symbol: 'WTI Oil', price: '82.14',  change: '-0.8%', up: false }
];
