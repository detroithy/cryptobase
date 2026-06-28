'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Sparkles, TrendingUp, ChevronRight, Radio, Zap, Eye, Clock, Filter, X } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import AIEventCard from '@/components/ai/AIEventCard';
import { aiEvents } from '@/lib/data';

const filterCategories = [
  'All', 'Bitcoin', 'Ethereum', 'Altcoins', 'DeFi', 'AI', 'Macro', 'Regulation', 'Exchange', 'Whales', 'Security'
];

export default function AILiveFeed() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const critical = aiEvents.filter(e => e.isCritical);
  const breaking = aiEvents.filter(e => e.isBreaking && !e.isCritical);

  const filtered = aiEvents.filter(e => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Bitcoin') return e.relatedCoins.some(c => c.symbol === 'BTC');
    if (activeFilter === 'Ethereum') return e.relatedCoins.some(c => c.symbol === 'ETH');
    if (activeFilter === 'Altcoins') return e.relatedCoins.some(c => !['BTC', 'ETH'].includes(c.symbol));
    if (activeFilter === 'Whales') return e.category === 'Whale';
    if (activeFilter === 'Security') return e.category === 'Security';
    if (activeFilter === 'Exchange') return e.category === 'Exchange';
    if (activeFilter === 'Macro') return e.category === 'Macro';
    if (activeFilter === 'Regulation') return e.category === 'Regulation';
    if (activeFilter === 'DeFi') return e.category === 'DeFi';
    if (activeFilter === 'AI') return e.tags.some(t => t.toLowerCase().includes('ai'));
    return true;
  });

  const displayEvents = showAll ? filtered : filtered.slice(0, 5);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
              LIVE
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-medium">
              <Sparkles size={12} />
              AI-POWERED
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            AI Live Intelligence
          </h2>
          <p className="text-sm text-muted mt-1">Real-time AI-generated market insights and events</p>
        </div>
        <Link
          href="/ai-feed"
          className="hidden sm:flex items-center gap-2 px-4 py-2 glass rounded-xl text-sm text-muted hover:text-white hover:bg-white/5 transition-all"
        >
          View All Events
          <ChevronRight size={16} />
        </Link>
      </motion.div>

      <div className="flex flex-wrap gap-2 mb-6">
        {filterCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => { setActiveFilter(cat); setShowAll(false); }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeFilter === cat ? 'bg-gold/20 text-gold border border-gold/20' : 'bg-white/5 text-muted hover:text-white hover:bg-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {displayEvents.map((event, i) => (
            <AIEventCard key={event.id} event={event} index={i} compact />
          ))}
        </AnimatePresence>
      </div>

      {filtered.length > 5 && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 px-6 py-3 glass rounded-xl text-sm text-muted hover:text-white hover:bg-white/5 transition-all"
          >
            {showAll ? 'Show Less' : `View All ${filtered.length} Events`}
            <ChevronRight size={16} className={showAll ? 'rotate-90' : ''} />
          </button>
        </motion.div>
      )}

      <div className="sm:hidden mt-4 text-center">
        <Link
          href="/ai-feed"
          className="inline-flex items-center gap-2 px-4 py-2 glass rounded-xl text-sm text-muted hover:text-white hover:bg-white/5 transition-all"
        >
          View All Events
          <ChevronRight size={16} />
        </Link>
      </div>
    </section>
  );
}
