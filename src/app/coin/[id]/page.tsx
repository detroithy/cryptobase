'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Globe, FileText, ExternalLink, ChevronDown, TrendingUp, TrendingDown, Activity, BarChart3, Clock, Newspaper, MessageCircle, Share2 } from 'lucide-react';
import { useParams } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ParticleBackground from '@/components/ui/ParticleBackground';
import GlassCard from '@/components/ui/GlassCard';
import PriceChange from '@/components/ui/PriceChange';
import CoinIcon from '@/components/ui/CoinIcon';
import AIChatbot from '@/components/ai/AIChatbot';
import { coins, newsItems, formatPrice, formatLargeNumber } from '@/lib/data';

const timeframes = ['1D', '7D', '1M', '1Y', 'ALL'];
const indicators = [
  { label: 'RSI', value: '58.4', status: 'neutral' },
  { label: 'MACD', value: 'Bullish', status: 'positive' },
  { label: 'MA 50', value: '$65,432', status: 'neutral' },
  { label: 'MA 200', value: '$58,900', status: 'positive' },
  { label: 'Support', value: '$65,000', status: 'neutral' },
  { label: 'Resistance', value: '$72,000', status: 'neutral' },
];

const chartData = Array.from({ length: 100 }, (_, i) => {
  const base = 67000;
  const noise = Math.sin(i * 0.1) * 2000 + Math.sin(i * 0.05) * 3000 + (Math.random() - 0.5) * 1000;
  return { x: i, y: base + noise };
});

export default function CoinDetailPage() {
  const params = useParams();
  const [timeframe, setTimeframe] = useState('7D');
  const coin = coins.find((c) => c.id === params.id) || coins[0];
  const relatedNews = newsItems.filter((n) => n.category === coin.name || n.category === 'Crypto').slice(0, 3);

  const minY = Math.min(...chartData.map(d => d.y));
  const maxY = Math.max(...chartData.map(d => d.y));
  const range = maxY - minY || 1;

  const chartPath = chartData.map((d, i) => {
    const x = (i / (chartData.length - 1)) * 100;
    const y = 100 - ((d.y - minY) / range) * 100;
    return `${x},${y}`;
  });

  return (
    <>
      <Navbar />
      <ParticleBackground />
      <main className="relative z-10 flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <Link href="/market" className="inline-flex items-center gap-2 text-sm text-muted hover:text-white transition-colors mb-6">
              <ArrowLeft size={16} />
              Back to Market
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <GlassCard>
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <CoinIcon src={coin.image} alt={coin.name} size={56} />
                      <div>
                        <h1 className="text-2xl font-bold text-white">{coin.name}</h1>
                        <p className="text-sm text-muted">{coin.symbol} · Rank #{coin.rank}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-white">{formatPrice(coin.price)}</p>
                      <PriceChange value={coin.priceChange24h} className="justify-end" />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {timeframes.map((tf) => (
                      <button
                        key={tf}
                        onClick={() => setTimeframe(tf)}
                        className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          timeframe === tf ? 'bg-gold/20 text-gold border border-gold/20' : 'bg-white/5 text-muted hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {tf}
                      </button>
                    ))}
                  </div>

                  <div className="relative h-[300px] sm:h-[400px] w-full">
                    <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#D6A44A" stopOpacity="0.15" />
                          <stop offset="100%" stopColor="#D6A44A" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <polyline
                        points={chartPath.join(' ')}
                        fill="none"
                        stroke="#D6A44A"
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                      />
                      <polygon
                        points={`${chartPath.join(' ')},100,100 0,100`}
                        fill="url(#chart-fill)"
                      />
                    </svg>
                  </div>
                </GlassCard>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <GlassCard>
                  <h3 className="text-lg font-semibold text-white mb-4">Technical Analysis</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {indicators.map((ind) => (
                      <div key={ind.label} className="glass rounded-xl p-4">
                        <p className="text-xs text-muted mb-1">{ind.label}</p>
                        <p className={`text-sm font-semibold ${
                          ind.status === 'positive' ? 'text-green-400' : ind.status === 'negative' ? 'text-red-400' : 'text-white'
                        }`}>{ind.value}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            </div>

            <div className="space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white mb-4">Coin Info</h3>
                  <div className="space-y-3">
                    {[
                      { label: 'Market Cap', value: formatLargeNumber(coin.marketCap) },
                      { label: '24h Volume', value: formatLargeNumber(coin.volume24h) },
                      { label: 'Circulating Supply', value: `${(coin.circulatingSupply / 1e6).toFixed(2)}M ${coin.symbol}` },
                      { label: 'Total Supply', value: coin.totalSupply ? `${(coin.totalSupply / 1e6).toFixed(2)}M ${coin.symbol}` : 'Unlimited' },
                      { label: '24h Change', value: <PriceChange value={coin.priceChange24h} /> },
                      { label: '7d Change', value: <PriceChange value={coin.priceChange7d} /> },
                    ].map((item) => (
                      <div key={item.label} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                        <span className="text-xs text-muted">{item.label}</span>
                        <span className="text-xs font-medium text-white">{item.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/5">
                    <a href="#" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-xs text-muted hover:text-white hover:bg-white/10 transition-all">
                      <Globe size={12} /> Website
                    </a>
                    <a href="#" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-xs text-muted hover:text-white hover:bg-white/10 transition-all">
                      <FileText size={12} /> Whitepaper
                    </a>
                    <a href="#" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-xs text-muted hover:text-white hover:bg-white/10 transition-all">
                      <ExternalLink size={12} /> Explorer
                    </a>
                  </div>
                </GlassCard>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white mb-4">Related News</h3>
                  <div className="space-y-3">
                    {relatedNews.map((news) => (
                      <a key={news.id} href={news.url} className="block glass rounded-xl p-3 hover:bg-white/5 transition-all">
                        <p className="text-sm font-medium text-white mb-1 line-clamp-2">{news.title}</p>
                        <p className="text-xs text-muted">{news.source} · {news.date}</p>
                      </a>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <AIChatbot />
    </>
  );
}
