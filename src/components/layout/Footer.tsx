import Link from 'next/link';
import { TrendingUp, Code2, MessageCircleMore, Mail } from 'lucide-react';

const footerLinks = [
  { title: 'Platform', links: [
    { label: 'Market', href: '/market' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Watchlist', href: '/watchlist' },
    { label: 'News', href: '/news' },
    { label: 'Premium', href: '/premium' },
  ]},
  { title: 'Resources', links: [
    { label: 'API', href: '#' },
    { label: 'Documentation', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'FAQ', href: '#' },
    { label: 'Support', href: '#' },
  ]},
  { title: 'Company', links: [
    { label: 'About', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Contact', href: '#' },
  ]},
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                <TrendingUp size={18} className="text-dark" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">Crypto<span className="text-gold">Base</span></span>
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-sm">
              Premium cryptocurrency analytics platform powered by AI. Track, analyze, and manage your crypto portfolio with enterprise-grade tools.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-muted hover:text-gold hover:bg-gold/10 transition-all">
                <Code2 size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-muted hover:text-gold hover:bg-gold/10 transition-all">
                <MessageCircleMore size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-muted hover:text-gold hover:bg-gold/10 transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold text-white mb-4">{group.title}</h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-muted hover:text-gold transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted">
            © 2025 CryptoBase. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-xs text-muted hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="text-xs text-muted hover:text-white transition-colors">Terms</Link>
            <Link href="#" className="text-xs text-muted hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
