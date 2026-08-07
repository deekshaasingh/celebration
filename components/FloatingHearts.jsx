'use client';

import { useEffect, useState } from 'react';

const SYMBOLS = ['♥', '✦', '❀', '♡', '•'];

export default function FloatingHearts({ count = 22, className = '' }) {
  const [particles, setParticles] = useState(null);

  useEffect(() => {
    const arr = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 9 + Math.random() * 10,
      delay: Math.random() * 10,
      size: 10 + Math.random() * 20,
      drift: `${(Math.random() - 0.5) * 140}px`,
      symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      opacity: 0.35 + Math.random() * 0.5,
    }));
    setParticles(arr);
  }, [count]);

  if (!particles) return null;

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute bottom-0 animate-floatUp select-none"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            color: 'var(--bloom)',
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--drift': p.drift,
          }}
        >
          {p.symbol}
        </span>
      ))}
    </div>
  );
}
