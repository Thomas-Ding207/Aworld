'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getAllEvents, getAllDocuments } from '@/lib/data';
import { encodeSlug } from '@/lib/slug';

export default function EventsPage() {
  const [events] = useState(() => getAllEvents());

  const eventDocs = useMemo(() => {
    const docs = getAllDocuments();
    const counts: Record<string, number> = {};
    for (const e of events) {
      counts[e] = docs.filter(d => d.events.includes(e)).length;
    }
    return counts;
  }, [events]);

  return (
    <div className="min-h-full p-6 max-w-7xl mx-auto space-y-6">
      <div className="border-b border-border pb-4">
        <h1 className="text-xl font-bold font-mono tracking-wider text-yellow-400 mb-1">
          ◆ EVENT REGISTRY
        </h1>
        <p className="text-xs text-text-muted">全局事件索引 · {events.length} 个已记录事件</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {events.map((event, i) => {
          const count = eventDocs[event] || 0;
          return (
            <motion.div
              key={event}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <Link href={`/events/${encodeSlug(event)}/`}>
                <div className="border border-border hover:border-yellow-500/30 rounded-sm p-4 transition-all hover:bg-yellow-500/5">
                  <div className="flex items-start justify-between mb-2">
                    <span className="w-2 h-2 rounded-full bg-yellow-500/60 mt-1.5" />
                    <span className="text-[9px] text-text-muted font-mono">{count} doc{count !== 1 ? 's' : ''}</span>
                  </div>
                  <h3 className="text-sm font-mono text-yellow-400 tracking-wider">{event}</h3>
                  <div className="mt-2 h-1 bg-surface rounded-sm overflow-hidden">
                    <div
                      className="h-full bg-yellow-500/40 rounded-sm"
                      style={{ width: `${Math.min((count / 20) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
