'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export function TopBar() {
  const [time, setTime] = useState('');
  const [status, setStatus] = useState('CONNECTED');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toISOString().replace('T', ' ').slice(0, 19) + ' UTC');
    };
    update();
    const i = setInterval(update, 1000);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    const i = setInterval(() => {
      setStatus(prev => prev === 'CONNECTED' ? 'CONNECTED' : 'CONNECTED');
    }, 5000);
    return () => clearInterval(i);
  }, []);

  return (
    <header className="relative z-20 border-b border-border bg-surface/80 backdrop-blur-sm">
      <div className="flex items-center justify-between px-4 py-1.5 text-[11px] font-mono">
        <div className="flex items-center gap-4 text-text-muted">
          <Link href="/" className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="tracking-[0.2em] font-bold">ARCHIVE.TERMINAL</span>
          </Link>
          <span className="text-border-bright">|</span>
          <span>SYS.STATUS: <span className="text-green-400">{status}</span></span>
          <span className="text-border-bright">|</span>
          <span>NODE: DB-PRIMARY-01</span>
        </div>

        <div className="flex items-center gap-4 text-text-muted">
          <span>DB.ENTRIES: <span className="text-cyan-400">139</span></span>
          <span className="text-border-bright">|</span>
          <span>CLR: <span className="text-yellow-400">L4</span></span>
          <span className="text-border-bright">|</span>
          <span>{time}</span>
          <Link
            href="/search/"
            className="ml-2 px-3 py-0.5 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 transition-colors"
          >
            SEARCH
          </Link>
        </div>
      </div>
    </header>
  );
}
