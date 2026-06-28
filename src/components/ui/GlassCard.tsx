'use client';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
}

export default function GlassCard({ children, className = '', hover = false, glow = false, onClick }: GlassCardProps) {
  return (
    <motion.div
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : undefined}
      className={`glass rounded-2xl p-6 transition-all duration-300 ${hover ? 'cursor-pointer hover:border-gold/20 hover:shadow-lg hover:shadow-gold/5' : ''} ${glow ? 'glow-gold' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
}
