'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Newspaper, TrendingUp, Clock, ChevronRight, Sparkles, ExternalLink } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ParticleBackground from '@/components/ui/ParticleBackground';
import GlassCard from '@/components/ui/GlassCard';
import AIChatbot from '@/components/ai/AIChatbot';
import { newsItems } from '@/lib/data';

const categories = ['All', 'Crypto', 'Bitcoin', 'Ethereum', 'Altcoins', 'Regulation', 'AI'];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const filtered = activeCategory === 'All' ? newsItems : newsItems.filter(n => n.category === activeCategory);
  const featured = newsItems.filter(n => n.isFeatured);
  const trending = newsItems.filter(n => n.isTrending);

  return (
    <>
      <Navbar />
      <ParticleBackground />
      <main className="relative z-10 flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">News</h1>
            <p className="text-muted">Stay informed with the latest crypto news</p>
          </motion.div>

          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeCategory === cat ? 'bg-gold/20 text-gold border border-gold/20' : 'bg-white/5 text-muted hover:text-white hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {activeCategory === 'All' && (
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles size={16} className="text-gold" />
                <h2 className="text-lg font-semibold text-white">Featured News</h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featured.map((news, i) => (
                  <motion.a
                    key={news.id}
                    href={news.url}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="group"
                  >
                    <GlassCard hover className="!p-0 overflow-hidden h-full">
                      <div className="relative h-48 overflow-hidden">
                        <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-gold/90 text-dark text-xs font-medium">
                          {news.category}
                        </span>
                        {news.isTrending && (
                          <span className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/80 text-white text-xs">
                            <TrendingUp size={10} /> Trending
                          </span>
                        )}
                      </div>
                      <div className="p-5">
                        <h3 className="text-sm font-semibold text-white mb-2 line-clamp-2 group-hover:text-gold transition-colors">{news.title}</h3>
                        <p className="text-xs text-muted line-clamp-2 mb-3">{news.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-xs text-muted">
                            <Clock size={12} />
                            {news.date}
                          </div>
                          <span className="text-xs text-muted">{news.source}</span>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.a>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 mb-6">
            <Newspaper size={16} className="text-gold" />
            <h2 className="text-lg font-semibold text-white">
              {activeCategory === 'All' ? 'Latest News' : activeCategory}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((news, i) => (
              <motion.a
                key={news.id}
                href={news.url}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="group"
              >
                <GlassCard hover className="!p-0 overflow-hidden h-full">
                  <div className="relative h-40 overflow-hidden">
                    <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-gold/90 text-dark text-xs font-medium">
                      {news.category}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-white mb-2 line-clamp-2 group-hover:text-gold transition-colors">{news.title}</h3>
                    <p className="text-xs text-muted line-clamp-2 mb-3">{news.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-muted">
                        <Clock size={12} />
                        {news.date}
                      </div>
                      <span className="flex items-center gap-1 text-xs text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                        Read More <ChevronRight size={12} />
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </motion.a>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <AIChatbot />
    </>
  );
}
