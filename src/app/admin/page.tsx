'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Coins, Newspaper, BarChart3, Crown, TrendingUp, TrendingDown, Activity, DollarSign, Eye, Bell, Settings } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ParticleBackground from '@/components/ui/ParticleBackground';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import AIChatbot from '@/components/ai/AIChatbot';
import { formatLargeNumber } from '@/lib/data';

const statsCards = [
  { label: 'Total Users', value: 124582, icon: Users, change: 12.5, color: 'text-blue-400' },
  { label: 'Active Coins', value: 2048, icon: Coins, change: 3.2, color: 'text-gold' },
  { label: 'News Articles', value: 15892, icon: Newspaper, change: 8.1, color: 'text-green-400' },
  { label: 'Total Revenue', value: 458200, icon: DollarSign, change: 22.3, color: 'text-purple-400', format: 'large' },
  { label: 'Premium Users', value: 12450, icon: Crown, change: 15.7, color: 'text-gold' },
  { label: 'API Requests', value: 2450000, icon: Activity, change: 34.2, color: 'text-blue-400', format: 'large' },
];

const recentUsers = [
  { name: 'Alex Johnson', email: 'alex@example.com', plan: 'Pro', date: '2 min ago', status: 'active' },
  { name: 'Sarah Chen', email: 'sarah@example.com', plan: 'Free', date: '15 min ago', status: 'active' },
  { name: 'Mike Peters', email: 'mike@example.com', plan: 'Enterprise', date: '1 hour ago', status: 'active' },
  { name: 'Emily Davis', email: 'emily@example.com', plan: 'Pro', date: '3 hours ago', status: 'inactive' },
  { name: 'David Kim', email: 'david@example.com', plan: 'Free', date: '5 hours ago', status: 'active' },
];

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState('overview');

  return (
    <>
      <Navbar />
      <ParticleBackground />
      <main className="relative z-10 flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
                <BarChart3 size={18} className="text-red-400" />
              </div>
              <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
            </div>
            <p className="text-muted">Platform overview and management</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
            {statsCards.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
              >
                <GlassCard className="!p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center">
                      <stat.icon size={14} className={stat.color} />
                    </div>
                    <span className="text-xs text-muted">{stat.label}</span>
                  </div>
                  {stat.format === 'large' ? (
                    <AnimatedCounter value={stat.value} formatFn={(v) => formatLargeNumber(v)} className="text-lg font-bold text-white" />
                  ) : (
                    <AnimatedCounter value={stat.value} decimals={0} className="text-lg font-bold text-white" />
                  )}
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp size={12} className="text-green-400" />
                    <span className="text-xs text-green-400 font-medium">+{stat.change}%</span>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label: 'Users', icon: Users, color: 'text-blue-400' },
                      { label: 'Coins', icon: Coins, color: 'text-gold' },
                      { label: 'News', icon: Newspaper, color: 'text-green-400' },
                      { label: 'Analytics', icon: BarChart3, color: 'text-purple-400' },
                    ].map((action) => (
                      <button
                        key={action.label}
                        className="glass rounded-xl p-4 text-center hover:bg-white/5 transition-all group"
                      >
                        <action.icon size={20} className={`mx-auto mb-2 ${action.color} group-hover:scale-110 transition-transform`} />
                        <span className="text-xs text-muted">{action.label}</span>
                      </button>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                <GlassCard className="!p-0">
                  <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white">Recent Users</h3>
                    <button className="text-xs text-gold hover:text-gold-light transition-colors">View All</button>
                  </div>
                  <div className="divide-y divide-white/5">
                    {recentUsers.map((user, i) => (
                      <div key={i} className="flex items-center justify-between px-6 py-3 hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-dark text-xs font-bold">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white">{user.name}</p>
                            <p className="text-xs text-muted">{user.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${user.plan === 'Pro' ? 'bg-gold/20 text-gold' : user.plan === 'Enterprise' ? 'bg-purple-500/20 text-purple-400' : 'bg-white/5 text-muted'}`}>
                            {user.plan}
                          </span>
                          <div className={`w-2 h-2 rounded-full ${user.status === 'active' ? 'bg-green-400' : 'bg-muted'}`} />
                          <span className="text-xs text-muted">{user.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            </div>

            <div className="space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white mb-4">Platform Health</h3>
                  <div className="space-y-4">
                    {[
                      { label: 'Server Uptime', value: '99.98%', status: 'positive' },
                      { label: 'API Latency', value: '42ms', status: 'positive' },
                      { label: 'Error Rate', value: '0.02%', status: 'positive' },
                      { label: 'Active Connections', value: '12,458', status: 'neutral' },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between">
                        <span className="text-xs text-muted">{item.label}</span>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${item.status === 'positive' ? 'bg-green-400' : 'bg-gold'}`} />
                          <span className="text-xs text-white font-medium">{item.value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white mb-4">Subscription Breakdown</h3>
                  <div className="space-y-3">
                    {[
                      { label: 'Free', count: 87500, percentage: 70, color: 'bg-white/10' },
                      { label: 'Pro', count: 28500, percentage: 23, color: 'bg-gold' },
                      { label: 'Enterprise', count: 8582, percentage: 7, color: 'bg-purple-500' },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted">{item.label}</span>
                          <span className="text-xs text-white font-medium">{item.count.toLocaleString()} ({item.percentage}%)</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.percentage}%` }} />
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
