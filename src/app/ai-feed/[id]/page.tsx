'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, TrendingUp, TrendingDown, Minus, Clock, Shield, ExternalLink, ChevronRight, AlertTriangle, BarChart3, MessageCircle, Newspaper, Sparkles } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ParticleBackground from '@/components/ui/ParticleBackground';
import GlassCard from '@/components/ui/GlassCard';
import CoinIcon from '@/components/ui/CoinIcon';
import AIChatbot from '@/components/ai/AIChatbot';
import { aiEvents } from '@/lib/data';

const sentimentConfig = {
  bullish: { color: 'text-green-400', bg: 'bg-green-500/10', icon: TrendingUp, label: 'Bullish' },
  neutral: { color: 'text-muted', bg: 'bg-white/5', icon: Minus, label: 'Neutral' },
  bearish: { color: 'text-red-400', bg: 'bg-red-500/10', icon: TrendingDown, label: 'Bearish' },
};

export default function AIEventDetailPage() {
  const params = useParams();
  const event = aiEvents.find(e => e.id === params.id) || aiEvents[0];

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted">Event not found</p>
      </div>
    );
  }

  const SentimentIcon = sentimentConfig[event.sentiment].icon;

  return (
    <>
      <Navbar />
      <ParticleBackground />
      <main className="relative z-10 flex-1 pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <Link href="/ai-feed" className="inline-flex items-center gap-2 text-sm text-muted hover:text-white transition-colors mb-6">
              <ArrowLeft size={16} />
              Back to AI Feed
            </Link>
          </motion.div>

          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <GlassCard className={event.isBreaking ? 'border-gold/30 glow-gold' : ''}>
                {event.isBreaking && (
                  <div className="flex items-center gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-400 text-xs font-semibold animate-pulse">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                      BREAKING
                    </span>
                    <span className="text-xs text-muted">{event.timestamp}</span>
                  </div>
                )}

                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium text-gold uppercase tracking-wider">{event.category}</span>
                      <span className="text-xs text-muted">{event.eventType}</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight">{event.headline}</h1>
                  </div>
                  <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium flex-shrink-0 ${sentimentConfig[event.sentiment].bg} ${sentimentConfig[event.sentiment].color}`}>
                    <SentimentIcon size={16} />
                    {sentimentConfig[event.sentiment].label}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted">Impact Score</span>
                    <div className="flex items-center gap-1">
                      <div className="relative w-32 h-2 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${event.impactScore >= 80 ? 'from-red-500 to-red-600' : event.impactScore >= 60 ? 'from-gold to-gold-dark' : event.impactScore >= 40 ? 'from-yellow-500 to-yellow-600' : 'from-green-500 to-green-600'}`}
                          style={{ width: `${event.impactScore}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-white">{event.impactScore}/100</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted">AI Confidence</span>
                    <span className={`text-sm font-bold ${event.confidenceScore >= 80 ? 'text-green-400' : event.confidenceScore >= 60 ? 'text-gold' : 'text-muted'}`}>
                      {event.confidenceScore}%
                    </span>
                  </div>

                  <div className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                    event.riskLevel === 'critical' ? 'bg-red-500/20 text-red-400' :
                    event.riskLevel === 'high' ? 'bg-gold/20 text-gold' :
                    event.riskLevel === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {event.riskLevel.charAt(0).toUpperCase() + event.riskLevel.slice(1)} Risk
                  </div>

                  <div className="flex items-center gap-1 text-xs text-muted">
                    <Clock size={12} />
                    {event.readTime}
                  </div>
                </div>

                <div className="glass rounded-xl p-5 mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles size={16} className="text-gold" />
                    <h3 className="text-sm font-semibold text-white">AI Summary</h3>
                  </div>
                  <p className="text-sm text-white/80 leading-relaxed">{event.summary}</p>
                </div>

                <div className="glass rounded-xl p-5 mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle size={16} className="text-gold" />
                    <h3 className="text-sm font-semibold text-white">Why It Matters</h3>
                  </div>
                  <p className="text-sm text-white/80 leading-relaxed">{event.whyItMatters}</p>
                </div>

                {event.sources.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-white mb-3">Sources</h3>
                    <div className="flex flex-wrap gap-2">
                      {event.sources.map((source) => (
                        <a
                          key={source.name}
                          href={source.url}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-xs text-muted hover:text-white hover:bg-white/10 transition-all"
                        >
                          {source.verified && <Shield size={12} className="text-green-400" />}
                          {source.name}
                          <ExternalLink size={10} />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {event.relatedCoins.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-white mb-3">Related Coins</h3>
                    <div className="flex flex-wrap gap-2">
                      {event.relatedCoins.map((coin) => (
                        <Link
                          key={coin.id}
                          href={`/coin/${coin.id}`}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 text-xs text-muted hover:text-white hover:bg-white/10 transition-all"
                        >
                          <img src={coin.image} alt={coin.symbol} className="w-4 h-4 rounded-full" />
                          {coin.name} ({coin.symbol})
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {event.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {event.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-md bg-gold/10 text-xs text-gold font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </GlassCard>
            </motion.div>

            {event.detailContent && (
              <>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                  <GlassCard>
                    <div className="flex items-center gap-2 mb-4">
                      <BarChart3 size={18} className="text-gold" />
                      <h2 className="text-lg font-semibold text-white">Professional Analysis</h2>
                    </div>
                    <p className="text-sm text-white/80 leading-relaxed">{event.detailContent.professionalArticle}</p>
                  </GlassCard>
                </motion.div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {event.detailContent.historicalSimilar.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                      <GlassCard>
                        <h3 className="text-sm font-semibold text-white mb-4">Historical Similar Events</h3>
                        <div className="space-y-3">
                          {event.detailContent.historicalSimilar.map((hist, i) => (
                            <div key={i} className="glass rounded-xl p-3">
                              <p className="text-sm text-white mb-1">{hist.headline}</p>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-muted">{hist.date}</span>
                                <span className="text-gold font-medium">Impact: {hist.impact}/100</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </GlassCard>
                    </motion.div>
                  )}

                  {event.detailContent.communitySentiment && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                      <GlassCard>
                        <div className="flex items-center gap-2 mb-4">
                          <MessageCircle size={16} className="text-gold" />
                          <h3 className="text-sm font-semibold text-white">Community Sentiment</h3>
                        </div>
                        <div className="space-y-3">
                          {[
                            { label: 'Bullish', value: event.detailContent.communitySentiment.bullish, color: 'bg-green-400' },
                            { label: 'Neutral', value: event.detailContent.communitySentiment.neutral, color: 'bg-muted' },
                            { label: 'Bearish', value: event.detailContent.communitySentiment.bearish, color: 'bg-red-400' },
                          ].map((s) => (
                            <div key={s.label}>
                              <div className="flex justify-between text-xs mb-1">
                                <span className={s.label === 'Bullish' ? 'text-green-400' : s.label === 'Bearish' ? 'text-red-400' : 'text-muted'}>{s.label}</span>
                                <span className="text-muted">{s.value}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                <div className={`h-full ${s.color} rounded-full`} style={{ width: `${s.value}%` }} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </GlassCard>
                    </motion.div>
                  )}
                </div>

                {event.detailContent.relatedNews.length > 0 && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                    <GlassCard>
                      <div className="flex items-center gap-2 mb-4">
                        <Newspaper size={16} className="text-gold" />
                        <h3 className="text-sm font-semibold text-white">Related News</h3>
                      </div>
                      <div className="space-y-3">
                        {event.detailContent.relatedNews.map((news, i) => (
                          <a key={i} href={news.url} className="flex items-center justify-between glass rounded-xl p-3 hover:bg-white/5 transition-all group">
                            <span className="text-sm text-white group-hover:text-gold transition-colors">{news.title}</span>
                            <ChevronRight size={14} className="text-muted group-hover:text-gold transition-colors" />
                          </a>
                        ))}
                      </div>
                    </GlassCard>
                  </motion.div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
      <Footer />
      <AIChatbot />
    </>
  );
}
