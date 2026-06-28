'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { TrendingUp, TrendingDown, Minus, Zap, ExternalLink, Clock, ChevronRight, Shield, AlertTriangle, Info, Sparkles } from 'lucide-react';
import { AIEvent } from '@/lib/types';

interface AIEventCardProps {
  event: AIEvent;
  index?: number;
  compact?: boolean;
  isDetail?: boolean;
}

const categoryIcons: Record<string, React.ElementType> = {
  'Market Movement': TrendingUp,
  'Whale': Zap,
  'Macro': TrendingUp,
  'Liquidation': TrendingDown,
  'ETF': TrendingUp,
  'Security': Shield,
  'On-Chain': Info,
  'Exchange': Sparkles,
  'Technology': Sparkles,
};

const sentimentConfig = {
  bullish: { color: 'text-green-400', bg: 'bg-green-500/10', icon: TrendingUp, label: 'Bullish' },
  neutral: { color: 'text-muted', bg: 'bg-white/5', icon: Minus, label: 'Neutral' },
  bearish: { color: 'text-red-400', bg: 'bg-red-500/10', icon: TrendingDown, label: 'Bearish' },
};

const impactColor = (score: number) => {
  if (score >= 80) return 'from-red-500 to-red-600';
  if (score >= 60) return 'from-gold to-gold-dark';
  if (score >= 40) return 'from-yellow-500 to-yellow-600';
  return 'from-green-500 to-green-600';
};

const impactLabel = (score: number) => {
  if (score >= 80) return 'Critical';
  if (score >= 60) return 'High';
  if (score >= 40) return 'Medium';
  return 'Low';
};

export default function AIEventCard({ event, index = 0, compact = false, isDetail = false }: AIEventCardProps) {
  const SentimentIcon = sentimentConfig[event.sentiment].icon;

  const cardContent = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className={`glass rounded-2xl transition-all duration-300 hover:bg-white/[0.04] ${
        event.isBreaking ? 'border-gold/30 glow-gold' : ''
      } ${!isDetail ? 'cursor-pointer hover:border-gold/20' : ''} overflow-hidden`}
    >
      {event.isBreaking && (
        <div className="px-5 pt-3 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-400 text-xs font-semibold animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            BREAKING
          </span>
          <span className="text-xs text-muted">{event.timestamp}</span>
        </div>
      )}

      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
              {React.createElement(categoryIcons[event.category] || Info, { size: 18, className: 'text-gold' })}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-xs font-medium text-gold uppercase tracking-wider">{event.category}</span>
                {!event.isBreaking && <span className="text-xs text-muted">{event.timestamp}</span>}
              </div>
              <h3 className={`font-semibold text-white leading-snug ${compact ? 'text-sm' : 'text-base'}`}>
                {event.headline}
              </h3>
            </div>
          </div>
          <div className={`flex-shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${sentimentConfig[event.sentiment].bg} ${sentimentConfig[event.sentiment].color}`}>
            <SentimentIcon size={12} />
            {sentimentConfig[event.sentiment].label}
          </div>
        </div>

        {!compact && (
          <p className="text-sm text-muted leading-relaxed mb-4">{event.summary}</p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted">Impact</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <div
                  key={star}
                  className={`w-2 h-2 rounded-full ${
                    star <= Math.ceil(event.impactScore / 20)
                      ? 'bg-gold'
                      : 'bg-white/10'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-muted">Confidence</span>
            <span className="text-white font-semibold">{event.confidenceScore}%</span>
          </div>

          <div className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
            event.riskLevel === 'critical' ? 'bg-red-500/20 text-red-400' :
            event.riskLevel === 'high' ? 'bg-gold/20 text-gold' :
            event.riskLevel === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
            'bg-green-500/20 text-green-400'
          }`}>
            {event.riskLevel.charAt(0).toUpperCase() + event.riskLevel.slice(1)}
          </div>

          {!compact && (
            <div className="flex items-center gap-1 text-xs text-muted">
              <Clock size={12} />
              {event.readTime}
            </div>
          )}
        </div>

        {!compact && event.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-white/5">
            {event.tags.map((tag) => (
              <span key={tag} className="px-2 py-0.5 rounded-md bg-white/5 text-xs text-muted hover:text-gold hover:bg-gold/10 transition-colors">
                {tag}
              </span>
            ))}
          </div>
        )}

        {!compact && event.sources.length > 0 && (
          <div className="flex items-center gap-3 mt-3">
            {event.sources.map((source) => (
              <span key={source.name} className="flex items-center gap-1 text-xs text-muted">
                {source.verified && <Shield size={10} className="text-green-400" />}
                {source.name}
              </span>
            ))}
          </div>
        )}

        {!isDetail && (
          <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {event.relatedCoins.slice(0, 3).map((coin) => (
                <div key={coin.id} className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/5">
                  <img src={coin.image} alt={coin.symbol} className="w-4 h-4 rounded-full" />
                  <span className="text-xs text-muted">{coin.symbol}</span>
                </div>
              ))}
            </div>
            <span className="flex items-center gap-1 text-xs text-gold">
              Details <ChevronRight size={12} />
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );

  if (isDetail) return cardContent;

  return (
    <Link href={`/ai-feed/${event.id}`}>
      {cardContent}
    </Link>
  );
}
