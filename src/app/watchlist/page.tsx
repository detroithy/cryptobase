'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Star, Bell, Plus, Trash2, Clock, TrendingUp } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ParticleBackground from '@/components/ui/ParticleBackground';
import GlassCard from '@/components/ui/GlassCard';
import CoinIcon from '@/components/ui/CoinIcon';
import PriceChange from '@/components/ui/PriceChange';
import AIChatbot from '@/components/ai/AIChatbot';
import { coins, sampleAlerts, formatPrice } from '@/lib/data';
import { Alert } from '@/lib/types';

export default function WatchlistPage() {
  const [alerts, setAlerts] = useState<Alert[]>(sampleAlerts);
  const [watchlist, setWatchlist] = useState(coins.filter(c => c.isFavorite));

  const removeFromWatchlist = (id: string) => {
    setWatchlist(watchlist.filter(c => c.id !== id));
  };

  const toggleAlert = (id: string) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, isActive: !a.isActive } : a));
  };

  const removeAlert = (id: string) => {
    setAlerts(alerts.filter(a => a.id !== id));
  };

  return (
    <>
      <Navbar />
      <ParticleBackground />
      <main className="relative z-10 flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Watchlist</h1>
            <p className="text-muted">Track your favorite coins and set price alerts</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <GlassCard className="!p-0">
                  <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Star size={16} className="text-gold fill-gold" />
                      <h3 className="text-sm font-semibold text-white">Favorite Coins</h3>
                    </div>
                    <span className="text-xs text-muted">{watchlist.length} coins</span>
                  </div>
                  <div className="divide-y divide-white/5">
                    {watchlist.map((coin, i) => (
                      <motion.div
                        key={coin.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-center justify-between px-6 py-4 hover:bg-white/5 transition-colors"
                      >
                        <Link href={`/coin/${coin.id}`} className="flex items-center gap-3 flex-1">
                          <CoinIcon src={coin.image} alt={coin.name} size={32} />
                          <div>
                            <p className="text-sm font-semibold text-white">{coin.name}</p>
                            <p className="text-xs text-muted">{coin.symbol}</p>
                          </div>
                        </Link>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-sm font-medium text-white">{formatPrice(coin.price)}</p>
                            <PriceChange value={coin.priceChange24h} />
                          </div>
                          <button onClick={() => removeFromWatchlist(coin.id)} className="p-2 rounded-lg text-muted hover:text-red-400 hover:bg-red-500/10 transition-all">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            </div>

            <div className="space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <GlassCard>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Bell size={16} className="text-gold" />
                      <h3 className="text-sm font-semibold text-white">Price Alerts</h3>
                    </div>
                    <button className="p-1.5 rounded-lg bg-gold/10 text-gold hover:bg-gold/20 transition-all">
                      <Plus size={14} />
                    </button>
                  </div>
                  <div className="space-y-3">
                    {alerts.map((alert) => (
                      <div key={alert.id} className="glass rounded-xl p-3">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <CoinIcon src={coins.find(c => c.id === alert.coinId)?.image || ''} alt={alert.coinName} size={20} />
                            <span className="text-sm font-medium text-white">{alert.coinName}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => toggleAlert(alert.id)}
                              className={`w-2.5 h-2.5 rounded-full transition-colors ${alert.isActive ? 'bg-green-400' : 'bg-muted'}`}
                            />
                            <button onClick={() => removeAlert(alert.id)} className="p-1 text-muted hover:text-red-400 transition-colors">
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted">{alert.type === 'above' ? 'Above' : 'Below'}</span>
                          <span className="text-white font-medium">{formatPrice(alert.targetPrice)}</span>
                          <span className="text-muted">Current: {formatPrice(alert.currentPrice)}</span>
                        </div>
                      </div>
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
