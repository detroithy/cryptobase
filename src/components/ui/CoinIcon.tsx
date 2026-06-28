import Image from 'next/image';

interface CoinIconProps {
  src: string;
  alt: string;
  size?: number;
  className?: string;
}

export default function CoinIcon({ src, alt, size = 32, className = '' }: CoinIconProps) {
  return (
    <div className={`relative flex-shrink-0 ${className}`} style={{ width: size, height: size }}>
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        className="rounded-full"
        unoptimized
      />
    </div>
  );
}
