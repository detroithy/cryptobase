'use client';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, TrendingUp, TrendingDown, Minus, Clock, Filter, Search, ChevronDown, X, Radio, Zap, Shield, Info, AlertTriangle, Eye, Star, BarChart3, Activity } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ParticleBackground from '@/components/ui/ParticleBackground';
import GlassCard from '@/components/ui/GlassCard';
import AIEventCard from '@/components/ai/AIEventCard';
import AIChatbot from '@/components/ai/AIChatbot';
import { aiEvents } from '@/lib/data';
import { AIEvent } from '@/lib/types';

const filterCategories = [
  { id: 'all', label: 'All Events' },
  { id: 'market', label: 'Market Movement' },
  { id: 'whale', label: 'Whale' },
  { id: 'macro', label: 'Macro' },
  { id: 'liquidation', label: 'Liquidation' },
  { id: 'etf', label: 'ETF' },
  { id: 'security', label: 'Security' },
  { id: 'onchain', label: 'On-Chain' },
  { id: 'exchange', label: 'Exchange' },
  { id: 'technology', label: 'Technology' },
];

const sortOptions = [
  { id: 'newest', label: 'Newest First' },
  { id: 'impact', label: 'Highest Impact' },
  { id: 'confidence', label: 'Highest Confidence' },
];

export default function AIFeedPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    let result = [...aiEvents];

    if (activeCategory !== 'all') {
      const catMap: Record<string, string> = {
        market: 'Market Movement', whale: 'Whale', macro: 'Macro',
        liquidation: 'Liquidation', etf: 'ETF', security: 'Security',
        onchain: 'On-Chain', exchange: 'Exchange', technology: 'Technology',
      };
      result = result.filter(e => e.category === catMap[activeCategory]);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(e =>
        e.headline.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.tags.some(t => t.toLowerCase().includes(q)) ||
        e.relatedCoins.some(c => c.symbol.toLowerCase().includes(q) || c.name.toLowerCase().includes(q))
      );
    }

    result.sort((a, b) => {
      if (a.isCritical !== b.isCritical) return a.isCritical ? -1 : 1;
      if (a.isBreaking !== b.isBreaking) return a.isBreaking ? -1 : 1;
      if (sortBy === 'impact') return b.impactScore - a.impactScore;
      if (sortBy === 'confidence') return b.confidenceScore - a.confidenceScore;
      return 0;
    });

    return result;
  }, [activeCategory, sortBy, searchQuery]);

  const criticalCount = aiEvents.filter(e => e.isCritical).length;
  const breakingCount = aiEvents.filter(e => e.isBreaking && !e.isCritical).length;

  return (
    <>
      <Navbar />
      <ParticleBackground />
      <main className="relative z-10 flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                LIVE
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-medium">
                <Sparkles size={12} />
                AI-POWERED
              </span>
              {criticalCount > 0 && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-medium">
                  <AlertTriangle size={12} />
                  {criticalCount} Critical
                </span>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">AI Intelligence Feed</h1>
            <p className="text-muted">Real-time AI-powered market intelligence monitoring 27+ event types across the crypto ecosystem</p>
          </motion.div>

          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3 space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="relative flex-1 w-full sm:max-w-md">
                  <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search events, coins, tags..."
                    className="w-full pl-10 pr-4 py-2.5 glass rounded-xl text-sm text-white placeholder-muted focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20"
                  />
                </div>
                <div className="relative">
                  <button
                    onClick={() => setShowSortDropdown(!showSortDropdown)}
                    className="flex items-center gap-2 px-4 py-2.5 glass rounded-xl text-sm text-muted hover:text-white hover:bg-white/5 transition-all"
                  >
                    <Filter size={14} />
                    {sortOptions.find(o => o.id === sortBy)?.label}
                    <ChevronDown size={14} />
                  </button>
                  {showSortDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-full right-0 mt-1 w-48 glass rounded-xl border border-white/10 shadow-xl z-20"
                    >
                      {sortOptions.map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => { setSortBy(opt.id); setShowSortDropdown(false); }}
                          className={`w-full text-left px-4 py-2.5 text-sm transition-colors first:rounded-t-xl last:rounded-b-xl ${
                            sortBy === opt.id ? 'text-gold bg-gold/10' : 'text-muted hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {filterCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      activeCategory === cat.id ? 'bg-gold/20 text-gold border border-gold/20' : 'bg-white/5 text-muted hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="popLayout">
                {filtered.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-20"
                  >
                    <Search size={40} className="mx-auto text-muted mb-4" />
                    <h3 className="text-lg font-semibold text-white mb-2">No events found</h3>
                    <p className="text-sm text-muted">Try adjusting your filters or search query</p>
                  </motion.div>
                ) : (
                  <div className="space-y-4">
                    {filtered.map((event, i) => (
                      <AIEventCard key={event.id} event={event} index={i} />
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white mb-4">Live Stats</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Radio size={14} className="text-green-400" />
                        <span className="text-xs text-muted">Total Events</span>
                      </div>
                      <span className="text-sm font-semibold text-white">{aiEvents.length}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AlertTriangle size={14} className="text-red-400" />
                        <span className="text-xs text-muted">Critical</span>
                      </div>
                      <span className="text-sm font-semibold text-red-400">{criticalCount}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Zap size={14} className="text-gold" />
                        <span className="text-xs text-muted">Breaking</span>
                      </div>
                      <span className="text-sm font-semibold text-gold">{breakingCount}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Eye size={14} className="text-blue-400" />
                        <span className="text-xs text-muted">Monitoring</span>
                      </div>
                      <span className="text-sm font-semibold text-white">27 Events</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Activity size={14} className="text-purple-400" />
                        <span className="text-xs text-muted">Avg Confidence</span>
                      </div>
                      <span className="text-sm font-semibold text-white">
                        {Math.round(aiEvents.reduce((s, e) => s + e.confidenceScore, 0) / aiEvents.length)}%
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white mb-4">Sentiment Distribution</h3>
                  <div className="space-y-3">
                    {[
                      { label: 'Bullish', count: aiEvents.filter(e => e.sentiment === 'bullish').length, color: 'bg-green-400', textColor: 'text-green-400' },
                      { label: 'Neutral', count: aiEvents.filter(e => e.sentiment === 'neutral').length, color: 'bg-muted', textColor: 'text-muted' },
                      { label: 'Bearish', count: aiEvents.filter(e => e.sentiment === 'bearish').length, color: 'bg-red-400', textColor: 'text-red-400' },
                    ].map((s) => {
                      const total = aiEvents.length;
                      const pct = total > 0 ? Math.round((s.count / total) * 100) : 0;
                      return (
                        <div key={s.label}>
                          <div className="flex items-center justify-between mb-1">
                            <span className={`text-xs font-medium ${s.textColor}`}>{s.label}</span>
                            <span className="text-xs text-muted">{s.count} ({pct}%)</span>
                          </div>
                          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className={`h-full ${s.color} rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </GlassCard>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white mb-4">Categories</h3>
                  <div className="space-y-2">
                    {[
                      { label: 'Market Movement', count: aiEvents.filter(e => e.category === 'Market Movement').length, color: 'text-gold' },
                      { label: 'On-Chain', count: aiEvents.filter(e => e.category === 'On-Chain').length, color: 'text-green-400' },
                      { label: 'Macro', count: aiEvents.filter(e => e.category === 'Macro').length, color: 'text-blue-400' },
                      { label: 'Security', count: aiEvents.filter(e => e.category === 'Security').length, color: 'text-red-400' },
                      { label: 'Whale', count: aiEvents.filter(e => e.category === 'Whale').length, color: 'text-purple-400' },
                      { label: 'Liquidation', count: aiEvents.filter(e => e.category === 'Liquidation').length, color: 'text-orange-400' },
                    ].map((cat) => (
                      <div key={cat.label} className="flex items-center justify-between">
                        <span className={`text-xs ${cat.color}`}>{cat.label}</span>
                        <span className="text-xs text-muted">{cat.count}</span>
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
