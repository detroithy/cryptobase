import { Coin, NewsItem, MarketOverview, PortfolioAsset, Alert, Transaction, AIEvent } from './types';

const coinImages: Record<string, string> = {
  BTC: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png',
  ETH: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
  BNB: 'https://cryptologos.cc/logos/bnb-bnb-logo.png',
  SOL: 'https://cryptologos.cc/logos/solana-sol-logo.png',
  XRP: 'https://cryptologos.cc/logos/xrp-xrp-logo.png',
  ADA: 'https://cryptologos.cc/logos/cardano-ada-logo.png',
  AVAX: 'https://cryptologos.cc/logos/avalanche-avax-logo.png',
  DOT: 'https://cryptologos.cc/logos/polkadot-new-dot-logo.png',
  DOGE: 'https://cryptologos.cc/logos/dogecoin-doge-logo.png',
  MATIC: 'https://cryptologos.cc/logos/polygon-matic-logo.png',
  LINK: 'https://cryptologos.cc/logos/chainlink-link-logo.png',
  UNI: 'https://cryptologos.cc/logos/uniswap-uni-logo.png',
  ATOM: 'https://cryptologos.cc/logos/cosmos-atom-logo.png',
  FIL: 'https://cryptologos.cc/logos/filecoin-fil-logo.png',
  APT: 'https://cryptologos.cc/logos/aptos-apt-logo.png',
  SUI: 'https://cryptologos.cc/logos/sui-sui-logo.png',
  ARB: 'https://cryptologos.cc/logos/arbitrum-arb-logo.png',
  OP: 'https://cryptologos.cc/logos/optimism-op-logo.png',
  NEAR: 'https://cryptologos.cc/logos/near-protocol-near-logo.png',
  INJ: 'https://cryptologos.cc/logos/injective-inj-logo.png',
};

function generateSparkline(basePrice: number, variance: number, points: number): number[] {
  const sparkline: number[] = [];
  let price = basePrice;
  for (let i = 0; i < points; i++) {
    price *= 1 + (Math.random() - 0.5) * variance;
    sparkline.push(price);
  }
  return sparkline;
}

export const coins: Coin[] = [
  { id: 'bitcoin', rank: 1, symbol: 'BTC', name: 'Bitcoin', image: coinImages.BTC, price: 67432.12, priceChange24h: 2.34, priceChange7d: 5.67, marketCap: 1324000000000, volume24h: 28450000000, circulatingSupply: 19700000, totalSupply: 21000000, sparkline: generateSparkline(67432, 0.02, 24), isFavorite: true },
  { id: 'ethereum', rank: 2, symbol: 'ETH', name: 'Ethereum', image: coinImages.ETH, price: 3456.78, priceChange24h: -1.23, priceChange7d: 3.45, marketCap: 415800000000, volume24h: 18650000000, circulatingSupply: 120230000, totalSupply: null, sparkline: generateSparkline(3456, 0.025, 24), isFavorite: true },
  { id: 'bnb', rank: 3, symbol: 'BNB', name: 'BNB', image: coinImages.BNB, price: 587.23, priceChange24h: 0.89, priceChange7d: -2.15, marketCap: 90200000000, volume24h: 2450000000, circulatingSupply: 153850000, totalSupply: 200000000, sparkline: generateSparkline(587, 0.02, 24), isFavorite: false },
  { id: 'solana', rank: 4, symbol: 'SOL', name: 'Solana', image: coinImages.SOL, price: 142.56, priceChange24h: 5.67, priceChange7d: 12.34, marketCap: 64200000000, volume24h: 4520000000, circulatingSupply: 450000000, totalSupply: null, sparkline: generateSparkline(142, 0.03, 24), isFavorite: true },
  { id: 'xrp', rank: 5, symbol: 'XRP', name: 'XRP', image: coinImages.XRP, price: 0.6234, priceChange24h: -0.45, priceChange7d: 1.23, marketCap: 34200000000, volume24h: 1850000000, circulatingSupply: 54800000000, totalSupply: 100000000000, sparkline: generateSparkline(0.6234, 0.015, 24), isFavorite: false },
  { id: 'cardano', rank: 6, symbol: 'ADA', name: 'Cardano', image: coinImages.ADA, price: 0.4523, priceChange24h: 3.21, priceChange7d: -4.56, marketCap: 15800000000, volume24h: 852000000, circulatingSupply: 35000000000, totalSupply: 45000000000, sparkline: generateSparkline(0.4523, 0.02, 24), isFavorite: false },
  { id: 'avalanche', rank: 7, symbol: 'AVAX', name: 'Avalanche', image: coinImages.AVAX, price: 34.56, priceChange24h: -2.34, priceChange7d: 8.90, marketCap: 13500000000, volume24h: 950000000, circulatingSupply: 390000000, totalSupply: 720000000, sparkline: generateSparkline(34.56, 0.025, 24), isFavorite: false },
  { id: 'polkadot', rank: 8, symbol: 'DOT', name: 'Polkadot', image: coinImages.DOT, price: 6.78, priceChange24h: 1.45, priceChange7d: -1.67, marketCap: 9800000000, volume24h: 520000000, circulatingSupply: 1440000000, totalSupply: null, sparkline: generateSparkline(6.78, 0.02, 24), isFavorite: false },
  { id: 'dogecoin', rank: 9, symbol: 'DOGE', name: 'Dogecoin', image: coinImages.DOGE, price: 0.1245, priceChange24h: 7.89, priceChange7d: -3.21, marketCap: 17800000000, volume24h: 1250000000, circulatingSupply: 142000000000, totalSupply: null, sparkline: generateSparkline(0.1245, 0.03, 24), isFavorite: false },
  { id: 'polygon', rank: 10, symbol: 'MATIC', name: 'Polygon', image: coinImages.MATIC, price: 0.7234, priceChange24h: -1.56, priceChange7d: 2.34, marketCap: 7200000000, volume24h: 480000000, circulatingSupply: 10000000000, totalSupply: 10000000000, sparkline: generateSparkline(0.7234, 0.02, 24), isFavorite: false },
  { id: 'chainlink', rank: 11, symbol: 'LINK', name: 'Chainlink', image: coinImages.LINK, price: 14.23, priceChange24h: 4.56, priceChange7d: 9.87, marketCap: 8500000000, volume24h: 620000000, circulatingSupply: 600000000, totalSupply: 1000000000, sparkline: generateSparkline(14.23, 0.025, 24), isFavorite: false },
  { id: 'uniswap', rank: 12, symbol: 'UNI', name: 'Uniswap', image: coinImages.UNI, price: 7.89, priceChange24h: -3.45, priceChange7d: -5.67, marketCap: 4700000000, volume24h: 320000000, circulatingSupply: 600000000, totalSupply: 1000000000, sparkline: generateSparkline(7.89, 0.02, 24), isFavorite: false },
  { id: 'cosmos', rank: 13, symbol: 'ATOM', name: 'Cosmos', image: coinImages.ATOM, price: 8.45, priceChange24h: 2.12, priceChange7d: 6.78, marketCap: 3300000000, volume24h: 210000000, circulatingSupply: 390000000, totalSupply: null, sparkline: generateSparkline(8.45, 0.02, 24), isFavorite: false },
  { id: 'filecoin', rank: 14, symbol: 'FIL', name: 'Filecoin', image: coinImages.FIL, price: 5.67, priceChange24h: -4.56, priceChange7d: 1.23, marketCap: 3200000000, volume24h: 280000000, circulatingSupply: 580000000, totalSupply: 1960000000, sparkline: generateSparkline(5.67, 0.03, 24), isFavorite: false },
  { id: 'aptos', rank: 15, symbol: 'APT', name: 'Aptos', image: coinImages.APT, price: 9.12, priceChange24h: 6.78, priceChange7d: 15.43, marketCap: 3800000000, volume24h: 350000000, circulatingSupply: 420000000, totalSupply: null, sparkline: generateSparkline(9.12, 0.035, 24), isFavorite: false },
  { id: 'sui', rank: 16, symbol: 'SUI', name: 'Sui', image: coinImages.SUI, price: 1.23, priceChange24h: 8.90, priceChange7d: 22.34, marketCap: 2900000000, volume24h: 310000000, circulatingSupply: 2400000000, totalSupply: 10000000000, sparkline: generateSparkline(1.23, 0.04, 24), isFavorite: false },
  { id: 'arbitrum', rank: 17, symbol: 'ARB', name: 'Arbitrum', image: coinImages.ARB, price: 0.89, priceChange24h: -2.34, priceChange7d: -8.90, marketCap: 2400000000, volume24h: 220000000, circulatingSupply: 2700000000, totalSupply: 10000000000, sparkline: generateSparkline(0.89, 0.025, 24), isFavorite: false },
  { id: 'optimism', rank: 18, symbol: 'OP', name: 'Optimism', image: coinImages.OP, price: 1.56, priceChange24h: 3.45, priceChange7d: -1.23, marketCap: 1800000000, volume24h: 180000000, circulatingSupply: 1150000000, totalSupply: null, sparkline: generateSparkline(1.56, 0.02, 24), isFavorite: false },
  { id: 'near', rank: 19, symbol: 'NEAR', name: 'NEAR Protocol', image: coinImages.NEAR, price: 4.56, priceChange24h: -5.67, priceChange7d: 4.56, marketCap: 5100000000, volume24h: 380000000, circulatingSupply: 1120000000, totalSupply: null, sparkline: generateSparkline(4.56, 0.03, 24), isFavorite: false },
  { id: 'injective', rank: 20, symbol: 'INJ', name: 'Injective', image: coinImages.INJ, price: 23.45, priceChange24h: 11.23, priceChange7d: 28.90, marketCap: 2200000000, volume24h: 190000000, circulatingSupply: 93000000, totalSupply: 100000000, sparkline: generateSparkline(23.45, 0.035, 24), isFavorite: false },
];

export const marketOverview: MarketOverview = {
  btcPrice: 67432.12,
  ethPrice: 3456.78,
  marketCap: 2450000000000,
  volume24h: 85600000000,
  btcDominance: 54.2,
  fearGreedIndex: 72,
  fearGreedLabel: 'Greed',
};

export const newsItems: NewsItem[] = [
  { id: '1', title: 'Bitcoin ETFs See Record Inflows of $1.2B in Single Week', description: 'Spot Bitcoin ETFs recorded their highest weekly inflows since launch, signaling strong institutional demand for the leading cryptocurrency.', url: '#', image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800', category: 'Bitcoin', date: '2 hours ago', source: 'CoinDesk', isFeatured: true, isTrending: true },
  { id: '2', title: 'Ethereum Layer 2 Solutions Hit All-Time High in TVL', description: 'The total value locked across Ethereum Layer 2 networks has reached a new milestone, with Arbitrum and Optimism leading the charge.', url: '#', image: 'https://images.unsplash.com/photo-1639762681057-408e52192e55?w=800', category: 'Ethereum', date: '4 hours ago', source: 'The Block', isFeatured: true, isTrending: true },
  { id: '3', title: 'Solana DeFi Ecosystem Surpasses $10B in Total Value Locked', description: 'Solana-based DeFi protocols have experienced explosive growth, with the ecosystem surpassing $10 billion in total value locked for the first time.', url: '#', image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800', category: 'Altcoins', date: '6 hours ago', source: 'CoinTelegraph', isFeatured: true, isTrending: false },
  { id: '4', title: 'SEC Approves First Spot Ethereum ETFs', description: 'In a landmark decision, the SEC has approved the first spot Ethereum ETFs, paving the way for mainstream institutional investment.', url: '#', image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800', category: 'Regulation', date: '8 hours ago', source: 'Bloomberg', isFeatured: true, isTrending: true },
  { id: '5', title: 'AI-Powered Trading Bots Now Handle 40% of Crypto Volume', description: 'Automated trading systems driven by artificial intelligence now account for nearly half of all cryptocurrency trading volume.', url: '#', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800', category: 'AI', date: '10 hours ago', source: 'CoinTelegraph', isFeatured: true, isTrending: false },
  { id: '6', title: 'Central Banks Accelerate CBDC Development Worldwide', description: 'More than 130 countries are now exploring central bank digital currencies, with several major economies entering pilot phases.', url: '#', image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800', category: 'Regulation', date: '12 hours ago', source: 'Reuters', isFeatured: false, isTrending: false },
  { id: '7', title: 'DeFi Lending Protocols Reach $50B in Active Loans', description: 'Decentralized lending platforms have achieved a new milestone with $50 billion in active loans across all protocols.', url: '#', image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800', category: 'Crypto', date: '14 hours ago', source: 'DeFi Pulse', isFeatured: false, isTrending: false },
  { id: '8', title: 'NFT Market Shows Signs of Recovery with 150% Volume Surge', description: 'After a prolonged downturn, the NFT market is showing strong signs of recovery with trading volumes surging 150% month-over-month.', url: '#', image: 'https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?w=800', category: 'Crypto', date: '16 hours ago', source: 'NFT Insider', isFeatured: false, isTrending: false },
];

export const portfolioAssets: PortfolioAsset[] = [
  { id: '1', coinId: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', image: coinImages.BTC, amount: 0.45, price: 67432.12, value: 30344.45, profit: 4523.67, profitPercentage: 17.52 },
  { id: '2', coinId: 'ethereum', name: 'Ethereum', symbol: 'ETH', image: coinImages.ETH, amount: 5.20, price: 3456.78, value: 17975.26, profit: -1234.56, profitPercentage: -6.43 },
  { id: '3', coinId: 'solana', name: 'Solana', symbol: 'SOL', image: coinImages.SOL, amount: 50, price: 142.56, value: 7128.00, profit: 2134.00, profitPercentage: 42.71 },
  { id: '4', coinId: 'avalanche', name: 'Avalanche', symbol: 'AVAX', image: coinImages.AVAX, amount: 100, price: 34.56, value: 3456.00, profit: -567.00, profitPercentage: -14.09 },
];

export const sampleAlerts: Alert[] = [
  { id: '1', coinId: 'bitcoin', coinName: 'Bitcoin', targetPrice: 70000, currentPrice: 67432.12, type: 'above', isActive: true },
  { id: '2', coinId: 'ethereum', coinName: 'Ethereum', targetPrice: 3200, currentPrice: 3456.78, type: 'below', isActive: true },
  { id: '3', coinId: 'solana', coinName: 'Solana', targetPrice: 150, currentPrice: 142.56, type: 'above', isActive: false },
];

export const sampleTransactions: Transaction[] = [
  { id: '1', type: 'buy', coinId: 'bitcoin', coinName: 'Bitcoin', coinSymbol: 'BTC', coinImage: coinImages.BTC, amount: 0.15, price: 65432.00, total: 9814.80, date: '2025-06-25' },
  { id: '2', type: 'buy', coinId: 'solana', coinName: 'Solana', coinSymbol: 'SOL', coinImage: coinImages.SOL, amount: 25, price: 128.45, total: 3211.25, date: '2025-06-24' },
  { id: '3', type: 'sell', coinId: 'ethereum', coinName: 'Ethereum', coinSymbol: 'ETH', coinImage: coinImages.ETH, amount: 1.5, price: 3521.34, total: 5282.01, date: '2025-06-23' },
  { id: '4', type: 'buy', coinId: 'avalanche', coinName: 'Avalanche', coinSymbol: 'AVAX', coinImage: coinImages.AVAX, amount: 100, price: 31.20, total: 3120.00, date: '2025-06-22' },
];

export const aiEvents: AIEvent[] = [
  {
    id: 'ai-1',
    category: 'Market Movement',
    eventType: 'Price Pump',
    headline: 'Bitcoin surges 8.2% in one hour — largest single-hour gain in 3 months',
    summary: 'Bitcoin experienced an unusually strong rally driven by a confluence of institutional buying, a short squeeze, and surging spot ETF volumes. Over $450M in short positions were liquidated.',
    whyItMatters: 'This move broke through key resistance at $68K and suggests institutional accumulation ahead of the upcoming halving. Similar patterns preceded the 2021 bull run.',
    impactScore: 94,
    confidenceScore: 97,
    sentiment: 'bullish',
    riskLevel: 'critical',
    sources: [
      { name: 'CoinDesk', url: '#', verified: true },
      { name: 'Glassnode', url: '#', verified: true },
      { name: 'CryptoQuant', url: '#', verified: true },
    ],
    relatedCoins: [
      { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', image: coinImages.BTC },
      { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', image: coinImages.ETH },
    ],
    tags: ['#Bitcoin', '#ETF', '#Bullish', '#Whale', '#Liquidation'],
    timestamp: '2 minutes ago',
    readTime: '3 min read',
    isBreaking: true,
    isCritical: true,
    detailContent: {
      professionalArticle: 'Bitcoin (BTC) recorded its most significant single-hour price movement in over 90 days, surging 8.2% from $62,400 to $67,520. The move was triggered by a cascade of events beginning with a $200M+ spot market buy order on Binance, which triggered a wave of short liquidations across major exchanges. On-chain data from Glassnode confirms that over 45,000 BTC were moved from exchange wallets to cold storage during the rally, indicating strong holder sentiment. The Bitcoin ETF saw net inflows of $320M on the day, the highest in three weeks.',
      affectedCoins: ['BTC', 'ETH', 'SOL', 'ORDI'],
      historicalSimilar: [
        { headline: 'Bitcoin jumps 9% after ETF approval news', date: 'Jan 2024', impact: 92 },
        { headline: 'BTC surges 7.5% on halving anticipation', date: 'Mar 2024', impact: 88 },
      ],
      communitySentiment: { bullish: 78, neutral: 15, bearish: 7 },
      relatedNews: [
        { title: 'Bitcoin ETF Inflows Hit $320M Daily', url: '#' },
        { title: 'Short Sellers Lose $450M in BTC Liquidation Cascade', url: '#' },
      ],
    },
  },
  {
    id: 'ai-2',
    category: 'Whale',
    eventType: 'Whale Transaction',
    headline: 'Whale moves 12,500 BTC ($840M) from unknown wallet to Binance',
    summary: 'A dormant whale wallet activated after 3.5 years and transferred 12,500 BTC to Binance. This could signal an intent to sell or reposition for institutional custody.',
    whyItMatters: 'Large BTC movements to exchanges historically precede price corrections. However, this could also be institutional custody migration. The wallet was last active during the 2021 bull cycle.',
    impactScore: 78,
    confidenceScore: 85,
    sentiment: 'bearish',
    riskLevel: 'high',
    sources: [
      { name: 'Whale Alert', url: '#', verified: true },
      { name: 'Arkham Intelligence', url: '#', verified: true },
    ],
    relatedCoins: [
      { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', image: coinImages.BTC },
    ],
    tags: ['#Bitcoin', '#Whale', '#Exchange', '#Bearish'],
    timestamp: '8 minutes ago',
    readTime: '2 min read',
    isBreaking: true,
    isCritical: false,
  },
  {
    id: 'ai-3',
    category: 'Macro',
    eventType: 'FED Announcements',
    headline: 'Federal Reserve holds rates steady at 5.25-5.50% — hints at September cut',
    summary: 'The FOMC kept interest rates unchanged as expected but signaled a potential rate cut in September if inflation continues to cool, which is broadly positive for risk assets including crypto.',
    whyItMatters: 'Lower interest rates reduce the opportunity cost of holding non-yielding assets like crypto. Historically, BTC has rallied 40-60% in the 6 months following the first rate cut of a cycle.',
    impactScore: 88,
    confidenceScore: 92,
    sentiment: 'bullish',
    riskLevel: 'high',
    sources: [
      { name: 'Federal Reserve', url: '#', verified: true },
      { name: 'Bloomberg', url: '#', verified: true },
      { name: 'Reuters', url: '#', verified: true },
    ],
    relatedCoins: [
      { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', image: coinImages.BTC },
      { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', image: coinImages.ETH },
    ],
    tags: ['#FED', '#Macro', '#Bullish', '#Rates'],
    timestamp: '15 minutes ago',
    readTime: '4 min read',
    isBreaking: false,
    isCritical: false,
  },
  {
    id: 'ai-4',
    category: 'Liquidation',
    eventType: 'Large Liquidations',
    headline: '$680M in crypto liquidations in 24 hours — largest since August 2023',
    summary: 'A cascade of long and short liquidations swept the market as Bitcoin volatility spiked. Longs accounted for $420M and shorts for $260M of the total.',
    whyItMatters: 'High liquidation volumes indicate an over-leveraged market. When leverage is flushed out, it often creates a healthier foundation for the next leg up. This clears weak hands.',
    impactScore: 82,
    confidenceScore: 95,
    sentiment: 'neutral',
    riskLevel: 'high',
    sources: [
      { name: 'Coinglass', url: '#', verified: true },
      { name: 'CoinDesk', url: '#', verified: true },
    ],
    relatedCoins: [
      { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', image: coinImages.BTC },
      { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', image: coinImages.ETH },
      { id: 'solana', name: 'Solana', symbol: 'SOL', image: coinImages.SOL },
    ],
    tags: ['#Liquidation', '#Volatility', '#Leverage'],
    timestamp: '22 minutes ago',
    readTime: '2 min read',
    isBreaking: false,
    isCritical: false,
  },
  {
    id: 'ai-5',
    category: 'ETF',
    eventType: 'ETF News',
    headline: 'Spot Ethereum ETF records $540M single-day inflow — new record',
    summary: 'The newly launched Spot Ethereum ETF saw its highest daily inflow since inception, surpassing the previous record by 35%. Institutional demand for ETH exposure is accelerating rapidly.',
    whyItMatters: 'Record ETH ETF inflows suggest institutional investors are rotating from BTC to ETH in anticipation of ETH-specific catalysts including the upcoming network upgrade and growing L2 ecosystem.',
    impactScore: 86,
    confidenceScore: 91,
    sentiment: 'bullish',
    riskLevel: 'high',
    sources: [
      { name: 'The Block', url: '#', verified: true },
      { name: 'Bloomberg', url: '#', verified: true },
      { name: 'CoinTelegraph', url: '#', verified: true },
    ],
    relatedCoins: [
      { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', image: coinImages.ETH },
      { id: 'arbitrum', name: 'Arbitrum', symbol: 'ARB', image: coinImages.ARB },
      { id: 'optimism', name: 'Optimism', symbol: 'OP', image: coinImages.OP },
    ],
    tags: ['#Ethereum', '#ETF', '#Institutional', '#Bullish'],
    timestamp: '35 minutes ago',
    readTime: '3 min read',
    isBreaking: true,
    isCritical: false,
  },
  {
    id: 'ai-6',
    category: 'Security',
    eventType: 'Security Incident',
    headline: 'DeFi protocol exploited for $45M — team confirms attack on social media',
    summary: 'A popular DeFi lending protocol on Arbitrum was exploited via a flash loan attack, draining $45M in various tokens. The team has paused all contracts and is investigating.',
    whyItMatters: 'DeFi exploits continue to be a systemic risk. This incident could impact TVL across Arbitrum DeFi and may trigger sell-offs in the protocol\'s native token. Users should revoke approvals.',
    impactScore: 76,
    confidenceScore: 98,
    sentiment: 'bearish',
    riskLevel: 'high',
    sources: [
      { name: 'Certik Alert', url: '#', verified: true },
      { name: 'DeFi Llama', url: '#', verified: true },
      { name: 'Protocol Twitter', url: '#', verified: true },
    ],
    relatedCoins: [
      { id: 'arbitrum', name: 'Arbitrum', symbol: 'ARB', image: coinImages.ARB },
      { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', image: coinImages.ETH },
    ],
    tags: ['#Security', '#DeFi', '#Exploit', '#Arbitrum'],
    timestamp: '42 minutes ago',
    readTime: '3 min read',
    isBreaking: true,
    isCritical: false,
  },
  {
    id: 'ai-7',
    category: 'Market Movement',
    eventType: 'Price Crash',
    headline: 'Solana drops 6.5% as network congestion concerns resurface',
    summary: 'SOL price fell sharply as reports emerged of renewed network congestion issues. Several validators reported delayed block finality, raising concerns about network reliability.',
    whyItMatters: 'Solana has faced periodic congestion issues during high-demand periods. While the team has been working on solutions, repeated incidents could impact developer confidence and ecosystem growth.',
    impactScore: 72,
    confidenceScore: 88,
    sentiment: 'bearish',
    riskLevel: 'medium',
    sources: [
      { name: 'SolScan', url: '#', verified: true },
      { name: 'CoinGecko', url: '#', verified: true },
    ],
    relatedCoins: [
      { id: 'solana', name: 'Solana', symbol: 'SOL', image: coinImages.SOL },
    ],
    tags: ['#Solana', '#Bearish', '#Network'],
    timestamp: '1 hour ago',
    readTime: '2 min read',
    isBreaking: false,
    isCritical: false,
  },
  {
    id: 'ai-8',
    category: 'On-Chain',
    eventType: 'On-chain Whale Activity',
    headline: 'Stablecoin supply surges by $2.8B in 48 hours — typically precedes major buying',
    summary: 'The combined supply of USDT and USDC increased by $2.8B over the weekend. Historical data shows such stablecoin minting often precedes significant buying pressure in the following 1-2 weeks.',
    whyItMatters: 'Stablecoin supply on exchanges is a leading indicator of potential buying pressure. This magnitude of increase has historically preceded BTC rallies of 15-25% within the following month.',
    impactScore: 84,
    confidenceScore: 89,
    sentiment: 'bullish',
    riskLevel: 'medium',
    sources: [
      { name: 'Glassnode', url: '#', verified: true },
      { name: 'CoinMetrics', url: '#', verified: true },
      { name: 'DefiLlama', url: '#', verified: true },
    ],
    relatedCoins: [
      { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', image: coinImages.BTC },
      { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', image: coinImages.ETH },
    ],
    tags: ['#Stablecoin', '#OnChain', '#Bullish', '#Whale'],
    timestamp: '1 hour ago',
    readTime: '3 min read',
    isBreaking: false,
    isCritical: false,
  },
  {
    id: 'ai-9',
    category: 'Exchange',
    eventType: 'Exchange Listing',
    headline: 'Binance lists perpetual futures for three AI-focused altcoins',
    summary: 'Binance announced perpetual futures contracts for three AI-related crypto projects, leading to immediate price surges of 15-25% for each token.',
    whyItMatters: 'Binance listings typically provide significant liquidity and price appreciation. AI-crypto projects are gaining traction and these listings could catalyze the AI crypto narrative.',
    impactScore: 68,
    confidenceScore: 90,
    sentiment: 'bullish',
    riskLevel: 'medium',
    sources: [
      { name: 'Binance Announcement', url: '#', verified: true },
      { name: 'CoinTelegraph', url: '#', verified: true },
    ],
    relatedCoins: [
      { id: 'near', name: 'NEAR Protocol', symbol: 'NEAR', image: coinImages.NEAR },
      { id: 'injective', name: 'Injective', symbol: 'INJ', image: coinImages.INJ },
    ],
    tags: ['#AI', '#Binance', '#Listing', '#Bullish'],
    timestamp: '1 hour ago',
    readTime: '2 min read',
    isBreaking: false,
    isCritical: false,
  },
  {
    id: 'ai-10',
    category: 'Technology',
    eventType: 'Ethereum Upgrades',
    headline: 'Ethereum\'s Pectra upgrade goes live on testnet — mainnet expected Q4',
    summary: 'The Ethereum Pectra upgrade, combining Prague and Electra improvements, successfully launched on the Holesky testnet. The upgrade introduces account abstraction and improved validator efficiency.',
    whyItMatters: 'Account abstraction (EIP-7702) is one of the most anticipated Ethereum upgrades, allowing smart contract wallets natively. This could dramatically improve UX and onboarding for new users.',
    impactScore: 80,
    confidenceScore: 93,
    sentiment: 'bullish',
    riskLevel: 'medium',
    sources: [
      { name: 'Ethereum Blog', url: '#', verified: true },
      { name: 'CoinDesk', url: '#', verified: true },
    ],
    relatedCoins: [
      { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', image: coinImages.ETH },
    ],
    tags: ['#Ethereum', '#Upgrade', '#AccountAbstraction', '#Bullish'],
    timestamp: '2 hours ago',
    readTime: '4 min read',
    isBreaking: false,
    isCritical: false,
    detailContent: {
      professionalArticle: 'The Ethereum Pectra upgrade represents the next major evolution of the Ethereum network. Successfully deployed on the Holesky testnet at epoch 256, the upgrade introduces several key Ethereum Improvement Proposals (EIPs) including EIP-7702 for account abstraction, which allows externally owned accounts (EOAs) to temporarily act as smart contract wallets during transactions. This is a paradigm shift for user experience in Ethereum applications.',
      affectedCoins: ['ETH', 'LDO', 'RPL'],
      historicalSimilar: [
        { headline: 'Ethereum Shapella upgrade goes live on mainnet', date: 'Apr 2023', impact: 75 },
        { headline: 'EIP-1559 activates — ETH turns deflationary', date: 'Aug 2021', impact: 85 },
      ],
      communitySentiment: { bullish: 72, neutral: 20, bearish: 8 },
      relatedNews: [
        { title: 'Pectra: The Next Ethereum Upgrade Explained', url: '#' },
        { title: 'Account Abstraction to Revolutionize Web3 UX', url: '#' },
      ],
    },
  },
];

export function formatPrice(price: number): string {
  if (price >= 1) return price.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (price >= 0.01) return price.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 4, maximumFractionDigits: 4 });
  return price.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 6, maximumFractionDigits: 6 });
}

export function formatLargeNumber(num: number): string {
  if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
  return `$${num.toFixed(2)}`;
}

export function formatPercentage(value: number): string {
  const prefix = value >= 0 ? '+' : '';
  return `${prefix}${value.toFixed(2)}%`;
}
