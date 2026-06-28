'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, TrendingUp, BarChart3, Shield, Zap, Sparkles, Bot, Globe, Coins, LineChart, Wallet, Bell, Newspaper, Star } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ParticleBackground from '@/components/ui/ParticleBackground';
import MarketOverview from '@/components/market/MarketOverview';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import AIChatbot from '@/components/ai/AIChatbot';
import AILiveFeed from '@/components/ai/AILiveFeed';
import { coins, formatLargeNumber, formatPrice } from '@/lib/data';

const features = [
  { icon: LineChart, title: 'Real-Time Analytics', description: 'Live market data with sub-second latency across all major exchanges.' },
  { icon: Bot, title: 'AI-Powered Insights', description: 'Machine learning algorithms predict market trends and identify opportunities.' },
  { icon: Wallet, title: 'Smart Portfolio', description: 'Track, analyze, and optimize your crypto portfolio with advanced tools.' },
  { icon: Bell, title: 'Price Alerts', description: 'Custom alerts for price movements, volume spikes, and market events.' },
  { icon: Newspaper, title: 'Curated News', description: 'AI-curated crypto news from hundreds of sources in real-time.' },
  { icon: Shield, title: 'Enterprise Security', description: 'Bank-grade encryption and security protocols to protect your data.' },
];

const topCoins = coins.slice(0, 5);

export default function Home() {
  return (
    <>
      <Navbar />
      <ParticleBackground />
      <main className="relative z-10 flex-1">
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-gold/5 via-transparent to-dark pointer-events-none" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-[150px] animate-pulse-glow pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gold/5 rounded-full blur-[100px] animate-pulse-glow pointer-events-none" style={{ animationDelay: '1.5s' }} />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold/10 border border-gold/20 rounded-full text-xs font-medium text-gold">
                <Sparkles size={14} />
                Next-Generation Crypto Intelligence
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
              className="text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight text-white mb-6 leading-[1.05]"
            >
              The Future of{' '}
              <span className="text-gradient">Crypto Intelligence</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Track the entire crypto market with AI-powered analytics, portfolio management, real-time prices and professional trading tools.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/market"
                className="group inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-dark font-semibold rounded-xl hover:bg-gold-light transition-all duration-200 shadow-lg shadow-gold/20"
              >
                Explore Market
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/register"
                className="group inline-flex items-center gap-2 px-8 py-3.5 glass text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-200"
              >
                Start Free
                <Sparkles size={18} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
              className="mt-16 grid grid-cols-2 md:grid-cols-5 gap-3 max-w-3xl mx-auto"
            >
              {topCoins.map((coin) => (
                <Link key={coin.id} href={`/coin/${coin.id}`} className="glass rounded-xl p-3 text-center hover:bg-white/5 transition-all group">
                  <img src={coin.image} alt={coin.name} className="w-8 h-8 mx-auto mb-1.5 rounded-full" />
                  <p className="text-xs font-medium text-white">{coin.symbol}</p>
                  <p className={`text-xs font-medium ${coin.priceChange24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {coin.priceChange24h >= 0 ? '+' : ''}{coin.priceChange24h.toFixed(2)}%
                  </p>
                </Link>
              ))}
            </motion.div>
          </div>
        </section>

        <MarketOverview />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Everything You Need to{' '}
              <span className="text-gradient">Dominate Crypto</span>
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              Enterprise-grade tools and AI-powered insights to make smarter trading decisions.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <GlassCard hover className="h-full">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                    <feature.icon size={20} className="text-gold" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{feature.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        <AILiveFeed />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="glass rounded-3xl p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-transparent to-gold/5 pointer-events-none" />
            <div className="relative">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl sm:text-4xl font-bold text-white mb-4"
              >
                Ready to Level Up Your{' '}
                <span className="text-gradient">Crypto Game</span>?
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-muted max-w-lg mx-auto mb-8"
              >
                Join thousands of traders using CryptoBase to make smarter investment decisions.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-dark font-semibold rounded-xl hover:bg-gold-light transition-all duration-200 shadow-lg shadow-gold/20"
                >
                  Get Started Free
                  <ArrowRight size={18} />
                </Link>
                <Link
                  href="/premium"
                  className="inline-flex items-center gap-2 px-8 py-3.5 glass text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
                >
                  View Premium
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <AIChatbot />
    </>
  );
}
