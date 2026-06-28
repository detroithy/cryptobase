'use client';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Activity, BarChart3, Globe, DollarSign, Zap, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import PriceChange from '@/components/ui/PriceChange';
import GlassCard from '@/components/ui/GlassCard';
import { marketOverview, coins } from '@/lib/data';
import { formatLargeNumber } from '@/lib/data';

export default function MarketOverview() {
  const sortedBy24h = [...coins].sort((a, b) => b.priceChange24h - a.priceChange24h);
  const topGainer = sortedBy24h[0];
  const topLoser = sortedBy24h[sortedBy24h.length - 1];

  const stats = [
    { label: 'BTC Price', value: marketOverview.btcPrice, format: 'price', icon: DollarSign, change: 2.34 },
    { label: 'ETH Price', value: marketOverview.ethPrice, format: 'price', icon: DollarSign, change: -1.23 },
    { label: 'Market Cap', value: marketOverview.marketCap, format: 'large', icon: Globe },
    { label: '24h Volume', value: marketOverview.volume24h, format: 'large', icon: Activity },
    { label: 'BTC Dominance', value: marketOverview.btcDominance, format: 'percent', icon: BarChart3 },
    { label: 'Fear & Greed', value: marketOverview.fearGreedIndex, format: 'index', icon: TrendingUp, label2: marketOverview.fearGreedLabel },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h2 className="text-2xl font-bold text-white">Market Overview</h2>
          <p className="text-sm text-muted mt-1">Real-time cryptocurrency market data</p>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <GlassCard className="!p-3 flex items-center gap-3">
            <TrendingUp size={16} className="text-green-400" />
            <div>
              <p className="text-xs text-muted">Top Gainer</p>
              <p className="text-sm font-semibold text-white">{topGainer.symbol} <span className="text-green-400">+{topGainer.priceChange24h.toFixed(2)}%</span></p>
            </div>
          </GlassCard>
          <GlassCard className="!p-3 flex items-center gap-3">
            <TrendingDown size={16} className="text-red-400" />
            <div>
              <p className="text-xs text-muted">Top Loser</p>
              <p className="text-sm font-semibold text-white">{topLoser.symbol} <span className="text-red-400">{topLoser.priceChange24h.toFixed(2)}%</span></p>
            </div>
          </GlassCard>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <GlassCard className="!p-4 h-full">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                  <stat.icon size={15} className="text-gold" />
                </div>
                <span className="text-xs text-muted">{stat.label}</span>
              </div>
              <div className="space-y-1">
                {stat.format === 'price' && (
                  <>
                    <AnimatedCounter value={stat.value} formatFn={formatLargeNumber} className="text-lg font-bold text-white" />
                    {stat.change !== undefined && <PriceChange value={stat.change} />}
                  </>
                )}
                {stat.format === 'large' && (
                  <AnimatedCounter value={stat.value} formatFn={formatLargeNumber} className="text-lg font-bold text-white" />
                )}
                {stat.format === 'percent' && (
                  <span className="text-lg font-bold text-white">{stat.value.toFixed(1)}%</span>
                )}
                {stat.format === 'index' && (
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-white">{stat.value}</span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${stat.label2 === 'Greed' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                      {stat.label2}
                    </span>
                  </div>
                )}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
