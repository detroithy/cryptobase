'use client';
import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  formatFn?: (value: number) => string;
}

export default function AnimatedCounter({ value, decimals = 2, prefix = '', suffix = '', duration = 2, className = '', formatFn }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTime: number;
          let animationFrame: number;

          const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(value * ease);
            if (progress < 1) {
              animationFrame = requestAnimationFrame(animate);
            } else {
              setDisplayValue(value);
            }
          };

          animationFrame = requestAnimationFrame(animate);
          return () => cancelAnimationFrame(animationFrame);
        }
      },
      { threshold: 0.1 }
    );

    observerRef.current.observe(el);
    return () => observerRef.current?.disconnect();
  }, [value, duration, hasAnimated]);

  if (formatFn) {
    return <span ref={ref} className={className}>{formatFn(displayValue)}</span>;
  }

  return (
    <span ref={ref} className={className}>
      {prefix}{hasAnimated ? displayValue.toFixed(decimals) : '0'}{suffix}
    </span>
  );
}
