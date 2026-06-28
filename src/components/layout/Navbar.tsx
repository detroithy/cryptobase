'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, TrendingUp, Search, Star, Newspaper, Bot, Crown, User, LayoutDashboard, Wallet, ChevronDown, Radio } from 'lucide-react';

const navLinks = [
  { href: '/ai-feed', label: 'AI Feed', icon: Radio },
  { href: '/market', label: 'Market', icon: TrendingUp },
  { href: '/news', label: 'News', icon: Newspaper },
  { href: '/portfolio', label: 'Portfolio', icon: Wallet },
  { href: '/watchlist', label: 'Watchlist', icon: Star },
  { href: '/premium', label: 'Premium', icon: Crown },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="absolute inset-0 bg-dark/80 backdrop-blur-2xl border-b border-white/5" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
              <TrendingUp size={18} className="text-dark" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">Crypto<span className="text-gold">Base</span></span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-2 px-4 py-2 text-sm text-muted hover:text-white rounded-xl hover:bg-white/5 transition-all duration-200"
              >
                <link.icon size={16} />
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/login"
              className="px-5 py-2 text-sm text-muted hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-5 py-2 text-sm font-medium text-dark bg-gold hover:bg-gold-light rounded-xl transition-all duration-200"
            >
              Get Started
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden relative z-50 p-2 text-muted hover:text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-full left-0 right-0 border-t border-white/5 bg-dark/95 backdrop-blur-2xl"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-sm text-muted hover:text-white hover:bg-white/5 rounded-xl transition-all"
                >
                  <link.icon size={18} />
                  {link.label}
                </Link>
              ))}
              <hr className="border-white/5 my-3" />
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-sm text-muted hover:text-white hover:bg-white/5 rounded-xl transition-all"
              >
                <User size={18} />
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center px-4 py-3 text-sm font-medium text-dark bg-gold rounded-xl mt-3"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
