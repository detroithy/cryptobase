import { TrendingDown, TrendingUp } from 'lucide-react';

interface PriceChangeProps {
  value: number;
  className?: string;
}

export default function PriceChange({ value, className = '' }: PriceChangeProps) {
  const isPositive = value >= 0;
  const prefix = isPositive ? '+' : '';

  return (
    <span className={`inline-flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-green-400' : 'text-red-400'} ${className}`}>
      {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
      {prefix}{value.toFixed(2)}%
    </span>
  );
}
