'use client';
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Search, Star, TrendingUp, Filter, ArrowUpDown, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ParticleBackground from '@/components/ui/ParticleBackground';
import GlassCard from '@/components/ui/GlassCard';
import PriceChange from '@/components/ui/PriceChange';
import SparklineChart from '@/components/ui/SparklineChart';
import CoinIcon from '@/components/ui/CoinIcon';
import AIChatbot from '@/components/ai/AIChatbot';
import { coins, formatPrice, formatLargeNumber } from '@/lib/data';

const ITEMS_PER_PAGE = 10;

export default function MarketPage() {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<string>('rank');
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);
  const [favorites, setFavorites] = useState<Set<string>>(new Set(['bitcoin', 'ethereum', 'solana']));

  const filtered = useMemo(() => {
    let list = [...coins];
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((c) => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q));
    }
    list.sort((a, b) => {
      const mul = sortAsc ? 1 : -1;
      switch (sortBy) {
        case 'price': return (a.price - b.price) * mul;
        case '24h': return (a.priceChange24h - b.priceChange24h) * mul;
        case '7d': return (a.priceChange7d - b.priceChange7d) * mul;
        case 'marketCap': return (a.marketCap - b.marketCap) * mul;
        case 'volume': return (a.volume24h - b.volume24h) * mul;
        default: return (a.rank - b.rank) * mul;
      }
    });
    return list;
  }, [search, sortBy, sortAsc]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const toggleSort = (key: string) => {
    if (sortBy === key) setSortAsc(!sortAsc);
    else { setSortBy(key); setSortAsc(key === 'rank'); }
    setPage(1);
  };

  const toggleFavorite = (id: string) => {
    const next = new Set(favorites);
    if (next.has(id)) next.delete(id); else next.add(id);
    setFavorites(next);
  };

  const SortHeader = ({ label, sortKey }: { label: string; sortKey: string }) => (
    <button onClick={() => toggleSort(sortKey)} className="flex items-center gap-1 text-xs font-medium text-muted hover:text-white transition-colors uppercase tracking-wider">
      {label}
      <ArrowUpDown size={12} className={sortBy === sortKey ? 'text-gold' : ''} />
    </button>
  );

  return (
    <>
      <Navbar />
      <ParticleBackground />
      <main className="relative z-10 flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Market</h1>
            <p className="text-muted">Real-time cryptocurrency prices and market data</p>
          </motion.div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
            <div className="relative flex-1 w-full sm:max-w-md">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                placeholder="Search coins..."
                className="w-full pl-10 pr-4 py-2.5 glass rounded-xl text-sm text-white placeholder-muted focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20"
              />
            </div>
          </div>

          <GlassCard className="!p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="px-4 py-4 text-left w-10"><span className="sr-only">Favorite</span></th>
                    <th className="px-4 py-4 text-left">#</th>
                    <th className="px-4 py-4 text-left">Name</th>
                    <th className="px-4 py-4 text-right"><SortHeader label="Price" sortKey="price" /></th>
                    <th className="px-4 py-4 text-right"><SortHeader label="24h" sortKey="24h" /></th>
                    <th className="px-4 py-4 text-right hidden md:table-cell"><SortHeader label="7d" sortKey="7d" /></th>
                    <th className="px-4 py-4 text-right hidden lg:table-cell"><SortHeader label="Market Cap" sortKey="marketCap" /></th>
                    <th className="px-4 py-4 text-right hidden lg:table-cell"><SortHeader label="Volume" sortKey="volume" /></th>
                    <th className="px-4 py-4 text-right hidden sm:table-cell">Chart</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((coin, i) => (
                    <motion.tr
                      key={coin.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors last:border-0"
                    >
                      <td className="px-4 py-4">
                        <button onClick={() => toggleFavorite(coin.id)} className="p-1">
                          <Heart size={14} className={favorites.has(coin.id) ? 'fill-gold text-gold' : 'text-muted hover:text-gold transition-colors'} />
                        </button>
                      </td>
                      <td className="px-4 py-4 text-sm text-muted">{coin.rank}</td>
                      <td className="px-4 py-4">
                        <Link href={`/coin/${coin.id}`} className="flex items-center gap-3">
                          <CoinIcon src={coin.image} alt={coin.name} size={28} />
                          <div>
                            <p className="text-sm font-semibold text-white">{coin.name}</p>
                            <p className="text-xs text-muted">{coin.symbol}</p>
                          </div>
                        </Link>
                      </td>
                      <td className="px-4 py-4 text-right text-sm font-medium text-white">{formatPrice(coin.price)}</td>
                      <td className="px-4 py-4 text-right"><PriceChange value={coin.priceChange24h} /></td>
                      <td className="px-4 py-4 text-right hidden md:table-cell"><PriceChange value={coin.priceChange7d} /></td>
                      <td className="px-4 py-4 text-right hidden lg:table-cell text-sm text-muted">{formatLargeNumber(coin.marketCap)}</td>
                      <td className="px-4 py-4 text-right hidden lg:table-cell text-sm text-muted">{formatLargeNumber(coin.volume24h)}</td>
                      <td className="px-4 py-4 text-right hidden sm:table-cell">
                        <SparklineChart data={coin.sparkline} positive={coin.priceChange24h >= 0} />
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-2 rounded-xl glass text-muted hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-9 h-9 rounded-xl text-sm font-medium transition-all ${p === page ? 'bg-gold text-dark' : 'glass text-muted hover:text-white hover:bg-white/5'}`}
                >
                  {p}
                </button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-2 rounded-xl glass text-muted hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <AIChatbot />
    </>
  );
}
