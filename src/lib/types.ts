export interface Coin {
  id: string;
  rank: number;
  symbol: string;
  name: string;
  image: string;
  price: number;
  priceChange24h: number;
  priceChange7d: number;
  marketCap: number;
  volume24h: number;
  circulatingSupply: number;
  totalSupply: number | null;
  sparkline: number[];
  isFavorite: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  url: string;
  image: string;
  category: string;
  date: string;
  source: string;
  isFeatured: boolean;
  isTrending: boolean;
}

export interface MarketOverview {
  btcPrice: number;
  ethPrice: number;
  marketCap: number;
  volume24h: number;
  btcDominance: number;
  fearGreedIndex: number;
  fearGreedLabel: string;
}

export interface PortfolioAsset {
  id: string;
  coinId: string;
  name: string;
  symbol: string;
  image: string;
  amount: number;
  price: number;
  value: number;
  profit: number;
  profitPercentage: number;
}

export interface Alert {
  id: string;
  coinId: string;
  coinName: string;
  targetPrice: number;
  currentPrice: number;
  type: 'above' | 'below';
  isActive: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface Transaction {
  id: string;
  type: 'buy' | 'sell';
  coinId: string;
  coinName: string;
  coinSymbol: string;
  coinImage: string;
  amount: number;
  price: number;
  total: number;
  date: string;
}

export type EventCategory = 'Market Movement' | 'On-Chain' | 'Macro' | 'Regulation' | 'Exchange' | 'DeFi' | 'Security' | 'Technology' | 'Mining' | 'ETF' | 'Whale' | 'Liquidation';
export type EventSentiment = 'bullish' | 'neutral' | 'bearish';
export type ImpactLevel = 'low' | 'medium' | 'high' | 'critical';

export interface AIEvent {
  id: string;
  category: EventCategory;
  eventType: string;
  headline: string;
  summary: string;
  whyItMatters: string;
  impactScore: number;
  confidenceScore: number;
  sentiment: EventSentiment;
  riskLevel: ImpactLevel;
  sources: { name: string; url: string; verified: boolean }[];
  relatedCoins: { id: string; name: string; symbol: string; image: string }[];
  tags: string[];
  timestamp: string;
  readTime: string;
  isBreaking: boolean;
  isCritical: boolean;
  detailContent?: {
    professionalArticle: string;
    affectedCoins: string[];
    historicalSimilar: { headline: string; date: string; impact: number }[];
    communitySentiment: { bullish: number; neutral: number; bearish: number };
    relatedNews: { title: string; url: string }[];
  };
}
