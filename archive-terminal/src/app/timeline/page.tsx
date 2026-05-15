'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getAllDocuments, getAllEvents } from '@/lib/data';
import { CATEGORY_STYLES } from '@/types';

export default function TimelinePage() {
  const [events] = useState(() => getAllEvents());
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [docs, setDocs] = useState<ReturnType<typeof getAllDocuments>>([]);

  useEffect(() => {
    setDocs(getAllDocuments());
  }, []);

  const filteredDocs = selectedEvent
    ? docs.filter(d => d.events.includes(selectedEvent))
    : docs;

  // Group by category for timeline view
  const timelineItems = filteredDocs.map((doc, i) => ({
    ...doc,
    timelineIndex: i,
  }));

  return (
    <div className="min-h-full p-6 max-w-7xl mx-auto space-y-6">
      <div className="border-b border-border pb-4">
        <h1 className="text-xl font-bold font-mono tracking-wider text-purple-400 mb-1">
          ◷ GLOBAL TIMELINE
        </h1>
        <p className="text-xs text-text-muted">
          全局时间线 · {filteredDocs.length} 份档案
        </p>
      </div>

      {/* Event filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedEvent(null)}
          className={`text-[10px] px-2 py-1 rounded-sm border font-mono transition-colors ${
            !selectedEvent ? 'bg-purple-500/10 border-purple-500/30 text-purple-400' : 'border-border text-text-muted hover:text-text-primary'
          }`}
        >
          ALL EVENTS
        </button>
        {events.map(event => (
          <button
            key={event}
            onClick={() => setSelectedEvent(event)}
            className={`text-[10px] px-2 py-1 rounded-sm border font-mono transition-colors ${
              selectedEvent === event ? 'bg-purple-500/10 border-purple-500/30 text-purple-400' : 'border-border text-text-muted hover:text-text-primary'
            }`}
          >
            {event}
          </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Center line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

        <div className="space-y-4">
          {timelineItems.map((doc, i) => {
            const isLeft = i % 2 === 0;
            const style = CATEGORY_STYLES[doc.category];

            return (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.015 }}
                className={`flex items-start gap-4 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Timeline dot */}
                <div className="relative z-10 flex items-center justify-center w-8 h-8 flex-shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2">
                  <div className="w-3 h-3 rounded-full border-2 bg-surface" style={{ borderColor: style?.colors?.primary || '#94a3b8' }} />
                </div>

                {/* Card */}
                <div className={`flex-1 ${isLeft ? 'md:pr-[calc(50%+2rem)]' : 'md:pl-[calc(50%+2rem)]'}`}>
                  <Link href={`/document/${doc.id}/`}>
                    <div className="border border-border hover:border-purple-500/20 rounded-sm p-3 transition-all bg-surface/50">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-[9px] px-1.5 py-0.5 rounded-sm border font-mono" style={{
                          color: style?.colors?.primary,
                          borderColor: style?.colors?.border,
                        }}>
                          {doc.category}
                        </span>
                        <span className="text-[9px] text-text-muted font-mono">#{String(doc.id).padStart(4, '0')}</span>
                      </div>
                      <h3 className="text-xs font-mono">{doc.title}</h3>
                      {doc.events.length > 0 && (
                        <div className="flex gap-1 mt-1">
                          {doc.events.map(e => (
                            <span key={e} className="text-[8px] text-yellow-400/60 font-mono">{e}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
