'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check, Crown, Sparkles, Zap, Shield, BarChart3, Bell, Trophy, ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ParticleBackground from '@/components/ui/ParticleBackground';
import GlassCard from '@/components/ui/GlassCard';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Get started with basic crypto tracking',
    icon: Sparkles,
    features: [
      'Real-time price data',
      'Basic portfolio tracking',
      '5 price alerts',
      'Market overview',
      'Standard news feed',
      'Community access',
    ],
    cta: 'Get Started',
    href: '/register',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'For serious traders and investors',
    icon: Crown,
    features: [
      'Everything in Free',
      'AI-powered analytics',
      'Unlimited price alerts',
      'Advanced portfolio tools',
      'Premium market data',
      'Technical indicators',
      'Priority support',
      'API access (1000 req/day)',
    ],
    cta: 'Start Free Trial',
    href: '/register',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: '/month',
    description: 'For institutions and power users',
    icon: Trophy,
    features: [
      'Everything in Pro',
      'Unlimited API access',
      'Dedicated account manager',
      'Custom alerts & webhooks',
      'White-label reports',
      'Multi-portfolio management',
      'Team collaboration',
      'SLA guarantee',
      'Early access to features',
    ],
    cta: 'Contact Sales',
    href: '#',
    popular: false,
  },
];

const comparisons = [
  { feature: 'Real-time Prices', free: true, pro: true, enterprise: true },
  { feature: 'Portfolio Tracking', free: 'Basic', pro: 'Advanced', enterprise: 'Multi-Portfolio' },
  { feature: 'Price Alerts', free: '5', pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'AI Analytics', free: false, pro: true, enterprise: true },
  { feature: 'Technical Indicators', free: false, pro: true, enterprise: true },
  { feature: 'API Access', free: false, pro: '1K/day', enterprise: 'Unlimited' },
  { feature: 'Priority Support', free: false, pro: true, enterprise: true },
  { feature: 'Account Manager', free: false, pro: false, enterprise: true },
  { feature: 'Custom Webhooks', free: false, pro: false, enterprise: true },
];

export default function PremiumPage() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <>
      <Navbar />
      <ParticleBackground />
      <main className="relative z-10 flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold/10 border border-gold/20 rounded-full text-xs font-medium text-gold mb-4">
              <Crown size={14} /> Premium Plans
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Unlock the Full <span className="text-gradient">CryptoBase</span> Experience
            </h1>
            <p className="text-muted max-w-xl mx-auto">
              Choose the plan that fits your trading style. Upgrade anytime.
            </p>
          </motion.div>

          <div className="flex items-center justify-center gap-3 mb-12">
            <span className={`text-sm ${!isAnnual ? 'text-white' : 'text-muted'}`}>Monthly</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative w-12 h-6 rounded-full transition-colors ${isAnnual ? 'bg-gold' : 'bg-white/10'}`}
            >
              <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${isAnnual ? 'translate-x-6' : 'translate-x-0.5'}`} />
            </button>
            <div className="flex items-center gap-2">
              <span className={`text-sm ${isAnnual ? 'text-white' : 'text-muted'}`}>Annual</span>
              <span className="px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 text-xs font-medium">Save 20%</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-gold text-dark text-xs font-semibold rounded-full">
                      <Zap size={12} /> Most Popular
                    </span>
                  </div>
                )}
                <GlassCard className={`h-full flex flex-col ${plan.popular ? 'border-gold/30 glow-gold' : ''}`}>
                  <div className="mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                      <plan.icon size={20} className="text-gold" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                    <p className="text-sm text-muted mb-4">{plan.description}</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-white">{plan.price}</span>
                      <span className="text-sm text-muted">{plan.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check size={16} className="text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={plan.href}
                    className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                      plan.popular
                        ? 'bg-gold text-dark hover:bg-gold-light shadow-lg shadow-gold/20'
                        : 'glass text-white hover:bg-white/10'
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight size={16} />
                  </Link>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <GlassCard className="max-w-5xl mx-auto !p-0 overflow-hidden">
              <div className="px-6 py-4 border-b border-white/5">
                <h3 className="text-sm font-semibold text-white">Feature Comparison</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="px-6 py-4 text-left text-xs text-muted font-medium uppercase tracking-wider">Feature</th>
                      <th className="px-6 py-4 text-center text-xs text-muted font-medium uppercase tracking-wider">Free</th>
                      <th className="px-6 py-4 text-center text-xs text-gold font-medium uppercase tracking-wider">Pro</th>
                      <th className="px-6 py-4 text-center text-xs text-muted font-medium uppercase tracking-wider">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {comparisons.map((row) => (
                      <tr key={row.feature} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 text-sm text-white">{row.feature}</td>
                        <td className="px-6 py-4 text-center">
                          {typeof row.free === 'boolean' ? (
                            row.free ? <Check size={16} className="text-green-400 mx-auto" /> : <span className="text-muted">—</span>
                          ) : (
                            <span className="text-sm text-muted">{row.free}</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-center">
                          {typeof row.pro === 'boolean' ? (
                            row.pro ? <Check size={16} className="text-green-400 mx-auto" /> : <span className="text-muted">—</span>
                          ) : (
                            <span className="text-sm text-gold">{row.pro}</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-center">
                          {typeof row.enterprise === 'boolean' ? (
                            row.enterprise ? <Check size={16} className="text-green-400 mx-auto" /> : <span className="text-muted">—</span>
                          ) : (
                            <span className="text-sm text-white">{row.enterprise}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
