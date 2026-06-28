'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ParticleBackground from '@/components/ui/ParticleBackground';
import GlassCard from '@/components/ui/GlassCard';
import CoinIcon from '@/components/ui/CoinIcon';
import PriceChange from '@/components/ui/PriceChange';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import AIChatbot from '@/components/ai/AIChatbot';
import { portfolioAssets, sampleTransactions, formatPrice, formatLargeNumber } from '@/lib/data';
import { PortfolioAsset } from '@/lib/types';

export default function PortfolioPage() {
  const [assets, setAssets] = useState<PortfolioAsset[]>(portfolioAssets);
  const totalValue = assets.reduce((sum, a) => sum + a.value, 0);
  const totalProfit = assets.reduce((sum, a) => sum + a.profit, 0);
  const totalCost = assets.reduce((sum, a) => sum + (a.value - a.profit), 0);
  const totalProfitPercent = totalCost > 0 ? (totalProfit / totalCost) * 100 : 0;

  const removeAsset = (id: string) => {
    setAssets(assets.filter(a => a.id !== id));
  };

  const pieData = assets.map(a => ({
    name: a.symbol,
    value: (a.value / totalValue) * 100,
    color: a.symbol === 'BTC' ? '#D6A44A' : a.symbol === 'ETH' ? '#627EEA' : a.symbol === 'SOL' ? '#00D18C' : '#E84142',
  }));

  const piePaths = (() => {
    let currentAngle = -90;
    return pieData.map((item) => {
      const angle = (item.value / 100) * 360;
      const startAngle = currentAngle;
      const endAngle = currentAngle + angle;
      currentAngle = endAngle;
      const x1 = 90 + 75 * Math.cos(startAngle * Math.PI / 180);
      const y1 = 90 + 75 * Math.sin(startAngle * Math.PI / 180);
      const x2 = 90 + 75 * Math.cos(endAngle * Math.PI / 180);
      const y2 = 90 + 75 * Math.sin(endAngle * Math.PI / 180);
      const largeArc = angle > 180 ? 1 : 0;
      return { name: item.name, d: `M 90 90 L ${x1} ${y1} A 75 75 0 ${largeArc} 1 ${x2} ${y2} Z`, color: item.color };
    });
  })();

  return (
    <>
      <Navbar />
      <ParticleBackground />
      <main className="relative z-10 flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Portfolio</h1>
            <p className="text-muted">Track and manage your crypto investments</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <GlassCard glow>
                <p className="text-sm text-muted mb-2">Total Balance</p>
                <AnimatedCounter value={totalValue} formatFn={(v) => formatLargeNumber(v)} className="text-3xl font-bold text-white" />
                <div className={`flex items-center gap-1 mt-2 text-sm font-medium ${totalProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {totalProfit >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  {totalProfit >= 0 ? '+' : ''}{formatPrice(totalProfit)} ({totalProfitPercent >= 0 ? '+' : ''}{totalProfitPercent.toFixed(2)}%)
                </div>
              </GlassCard>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
              <GlassCard>
                <p className="text-sm text-muted mb-2">Total Profit / Loss</p>
                <p className={`text-2xl font-bold ${totalProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {totalProfit >= 0 ? '+' : ''}{formatPrice(totalProfit)}
                </p>
                <p className="text-xs text-muted mt-1">All-time performance</p>
              </GlassCard>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <GlassCard>
                <p className="text-sm text-muted mb-2">Assets</p>
                <p className="text-2xl font-bold text-white">{assets.length}</p>
                <p className="text-xs text-muted mt-1">Different cryptocurrencies</p>
              </GlassCard>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <GlassCard className="!p-0">
                  <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white">Your Assets</h3>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold/10 text-gold text-xs font-medium hover:bg-gold/20 transition-all">
                      <Plus size={14} /> Add Asset
                    </button>
                  </div>
                  <div className="divide-y divide-white/5">
                    {assets.map((asset, i) => (
                      <motion.div
                        key={asset.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-center justify-between px-6 py-4 hover:bg-white/5 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <CoinIcon src={asset.image} alt={asset.name} size={36} />
                          <div>
                            <p className="text-sm font-semibold text-white">{asset.name}</p>
                            <p className="text-xs text-muted">{asset.amount} {asset.symbol}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <p className="text-sm font-semibold text-white">{formatPrice(asset.value)}</p>
                            <PriceChange value={asset.profitPercentage} />
                          </div>
                          <button onClick={() => removeAsset(asset.id)} className="p-2 rounded-lg text-muted hover:text-red-400 hover:bg-red-500/10 transition-all">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white mb-4">Recent Transactions</h3>
                  <div className="space-y-3">
                    {sampleTransactions.map((tx) => (
                      <div key={tx.id} className="flex items-center justify-between glass rounded-xl p-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${tx.type === 'buy' ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
                            {tx.type === 'buy' ? <ArrowUpRight size={16} className="text-green-400" /> : <ArrowDownRight size={16} className="text-red-400" />}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white capitalize">{tx.type} {tx.coinSymbol}</p>
                            <p className="text-xs text-muted">{tx.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-white">{tx.amount} {tx.coinSymbol}</p>
                          <p className="text-xs text-muted">{formatPrice(tx.total)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            </div>

            <div className="space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white mb-4">Asset Distribution</h3>
                  <div className="flex items-center justify-center mb-6">
                    <svg width="180" height="180" viewBox="0 0 180 180">
                      {piePaths.map((seg) => (
                        <path key={seg.name} d={seg.d} fill={seg.color} opacity="0.8" />
                      ))}
                      <circle cx="90" cy="90" r="45" fill="#090909" />
                      <text x="90" y="90" textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="16" fontWeight="bold">
                        {assets.length}
                      </text>
                      <text x="90" y="105" textAnchor="middle" dominantBaseline="middle" fill="#888" fontSize="10">
                        Assets
                      </text>
                    </svg>
                    <div className="space-y-2 w-full">
                      {pieData.map((item) => (
                        <div key={item.name} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                            <span className="text-muted">{item.name}</span>
                          </div>
                          <span className="font-medium text-white">{item.value.toFixed(1)}%</span>
                        </div>
                      ))}
                    </div>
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
