'use client';

import { useEffect, useState } from 'react';

export function BackgroundEffects() {
  const [particles, setParticles] = useState<{ id: number; left: string; delay: string; dur: string }[]>([]);

  useEffect(() => {
    const p = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 15}s`,
      dur: `${8 + Math.random() * 15}s`,
    }));
    setParticles(p);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Data stream lines */}
      <div className="absolute inset-0 overflow-hidden">
        {[1, 2, 3, 4, 5].map(i => (
          <div
            key={i}
            className="absolute w-px bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent"
            style={{
              left: `${15 + i * 16}%`,
              height: '80%',
              top: '-10%',
              animation: `data-flow-down ${5 + i * 2}s linear infinite`,
              animationDelay: `${i * 1.5}s`,
            }}
          />
        ))}
      </div>

      {/* Floating particles */}
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute w-1 h-1 bg-cyan-400/30 rounded-full"
          style={{
            left: p.left,
            bottom: '-10px',
            animation: `particle-up ${p.dur} linear infinite`,
            animationDelay: p.delay,
          }}
        />
      ))}

      {/* Corner scan lines */}
      <div
        className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent"
        style={{
          top: '30%',
          animation: 'scan-vertical 8s linear infinite',
        }}
      />
      <div
        className="absolute w-0.5 h-full bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent"
        style={{
          left: '60%',
          animation: 'scan-vertical 12s linear infinite',
        }}
      />
    </div>
  );
}
