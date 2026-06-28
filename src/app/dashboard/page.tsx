'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { User, Wallet, Star, Bell, Settings, Shield, Key, Crown, TrendingUp, TrendingDown, LogOut, ChevronRight, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ParticleBackground from '@/components/ui/ParticleBackground';
import GlassCard from '@/components/ui/GlassCard';
import CoinIcon from '@/components/ui/CoinIcon';
import PriceChange from '@/components/ui/PriceChange';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import AIChatbot from '@/components/ai/AIChatbot';
import { portfolioAssets, formatPrice, formatLargeNumber } from '@/lib/data';

const tabs = [
  { id: 'overview', label: 'Overview', icon: User },
  { id: 'portfolio', label: 'Portfolio', icon: Wallet },
  { id: 'watchlist', label: 'Watchlist', icon: Star },
  { id: 'alerts', label: 'Alerts', icon: Bell },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'api', label: 'API Keys', icon: Key },
  { id: 'subscription', label: 'Subscription', icon: Crown },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <>
      <Navbar />
      <ParticleBackground />
      <main className="relative z-10 flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
            <p className="text-muted">Welcome back, Alex</p>
          </motion.div>

          <div className="grid lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1">
              <GlassCard className="!p-3">
                <nav className="space-y-1">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        activeTab === tab.id ? 'bg-gold/10 text-gold' : 'text-muted hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <tab.icon size={16} />
                      {tab.label}
                    </button>
                  ))}
                  <hr className="border-white/5 my-2" />
                  <button className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-muted hover:text-red-400 hover:bg-red-500/5 transition-all">
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </nav>
              </GlassCard>
            </div>

            <div className="lg:col-span-3 space-y-6">
              {activeTab === 'overview' && (
                <>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <GlassCard glow>
                      <p className="text-xs text-muted mb-1">Total Balance</p>
                      <AnimatedCounter value={58903.71} formatFn={(v) => formatLargeNumber(v)} className="text-xl font-bold text-white" />
                      <div className="flex items-center gap-1 mt-1 text-xs text-green-400 font-medium">
                        <TrendingUp size={12} /> +$5,856.11 (11.04%)
                      </div>
                    </GlassCard>
                    <GlassCard>
                      <p className="text-xs text-muted mb-1">Today's P&L</p>
                      <p className="text-xl font-bold text-green-400">+$1,234.56</p>
                      <div className="flex items-center gap-1 mt-1 text-xs text-green-400 font-medium">
                        <ArrowUpRight size={12} /> +2.14%
                      </div>
                    </GlassCard>
                    <GlassCard>
                      <p className="text-xs text-muted mb-1">Active Alerts</p>
                      <p className="text-xl font-bold text-white">5</p>
                      <p className="text-xs text-muted mt-1">3 triggered today</p>
                    </GlassCard>
                  </div>

                  <GlassCard>
                    <h3 className="text-sm font-semibold text-white mb-4">Recent Activity</h3>
                    <div className="space-y-3">
                      {[
                        { type: 'buy', coin: 'BTC', amount: '0.05', value: '$3,371.61', time: '2 hours ago' },
                        { type: 'sell', coin: 'ETH', amount: '1.5', value: '$5,185.17', time: '5 hours ago' },
                        { type: 'alert', coin: 'SOL', message: 'Price alert triggered at $145', time: '8 hours ago' },
                        { type: 'buy', coin: 'AVAX', amount: '50', value: '$1,728.00', time: '1 day ago' },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between glass rounded-xl p-3">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              item.type === 'buy' ? 'bg-green-500/10' : item.type === 'sell' ? 'bg-red-500/10' : 'bg-gold/10'
                            }`}>
                              {item.type === 'buy' ? <ArrowUpRight size={16} className="text-green-400" /> : 
                               item.type === 'sell' ? <ArrowDownRight size={16} className="text-red-400" /> : 
                               <Bell size={16} className="text-gold" />}
                            </div>
                            <div>
                              <p className="text-sm text-white">
                                {item.type === 'alert' ? item.message : `${item.type === 'buy' ? 'Bought' : 'Sold'} ${item.amount} ${item.coin}`}
                              </p>
                              <p className="text-xs text-muted">{item.time}</p>
                            </div>
                          </div>
                          {item.value && <span className="text-sm font-medium text-white">{item.value}</span>}
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                </>
              )}

              {activeTab === 'portfolio' && (
                <GlassCard className="!p-0">
                  <div className="px-6 py-4 border-b border-white/5">
                    <h3 className="text-sm font-semibold text-white">Your Assets</h3>
                  </div>
                  <div className="divide-y divide-white/5">
                    {portfolioAssets.map((asset) => (
                      <div key={asset.id} className="flex items-center justify-between px-6 py-4 hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-3">
                          <CoinIcon src={asset.image} alt={asset.name} size={32} />
                          <div>
                            <p className="text-sm font-semibold text-white">{asset.name}</p>
                            <p className="text-xs text-muted">{asset.amount} {asset.symbol}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-white">{formatPrice(asset.value)}</p>
                          <PriceChange value={asset.profitPercentage} />
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              )}

              {activeTab === 'settings' && (
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white mb-6">Account Settings</h3>
                  <div className="space-y-4">
                    {[
                      { label: 'Display Currency', value: 'USD ($)' },
                      { label: 'Language', value: 'English' },
                      { label: 'Time Zone', value: 'UTC-5 (EST)' },
                      { label: 'Chart Theme', value: 'Dark' },
                      { label: 'Notifications', value: 'Push & Email' },
                    ].map((setting) => (
                      <div key={setting.label} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                        <span className="text-sm text-muted">{setting.label}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-white">{setting.value}</span>
                          <ChevronRight size={14} className="text-muted" />
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              )}

              {activeTab === 'subscription' && (
                <GlassCard>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-sm font-semibold text-white">Current Plan</h3>
                      <p className="text-xs text-muted mt-1">You are on the Pro plan</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-gold/20 text-gold text-xs font-medium">Active</span>
                  </div>
                  <div className="glass rounded-xl p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-white font-medium">Pro Plan</span>
                      <span className="text-sm text-gold font-semibold">$29/month</span>
                    </div>
                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full w-[65%] bg-gradient-to-r from-gold to-gold-light rounded-full" />
                    </div>
                    <p className="text-xs text-muted mt-2">65% of billing period remaining</p>
                  </div>
                  <button className="w-full py-3 bg-gold text-dark font-semibold rounded-xl hover:bg-gold-light transition-all">
                    Manage Subscription
                  </button>
                </GlassCard>
              )}

              {activeTab !== 'overview' && activeTab !== 'portfolio' && activeTab !== 'settings' && activeTab !== 'subscription' && (
                <GlassCard>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                      {activeTab === 'watchlist' ? <Star size={20} className="text-gold" /> :
                       activeTab === 'alerts' ? <Bell size={20} className="text-gold" /> :
                       activeTab === 'security' ? <Shield size={20} className="text-gold" /> :
                       <Key size={20} className="text-gold" />}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white capitalize">{activeTab}</h3>
                      <p className="text-xs text-muted">Manage your {activeTab} settings</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted">This section is coming soon.</p>
                </GlassCard>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <AIChatbot />
    </>
  );
}
