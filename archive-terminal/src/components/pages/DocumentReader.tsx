'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getDocumentById, getRelatedDocuments, getAllDocuments } from '@/lib/data';
import type { Document } from '@/types';
import { CATEGORY_STYLES, SECRECY_COLORS, SECRECY_ORDER, SEAL_NAMES } from '@/types';
import { encodeSlug } from '@/lib/slug';

export function DocumentReader({ id }: { id: number }) {
  const [doc, setDoc] = useState<Document | null>(null);
  const [related, setRelated] = useState<Document[]>([]);
  const [readingProgress, setReadingProgress] = useState(0);
  const [scanPhase, setScanPhase] = useState(0);

  useEffect(() => {
    const d = getDocumentById(id);
    if (d) {
      setDoc(d);
      setRelated(getRelatedDocuments(d, 8));
      setScanPhase(0);
      setTimeout(() => setScanPhase(1), 300);
      setTimeout(() => setScanPhase(2), 800);
    }
  }, [id]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0) setReadingProgress(Math.min((window.scrollY / h) * 100, 100));
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!doc) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="text-red-400 text-4xl mb-4">⚠</div>
          <div className="text-sm font-mono text-text-muted">DOCUMENT NOT FOUND</div>
          <div className="text-xs text-text-muted mt-1">ID: {id}</div>
          <Link href="/database/" className="text-xs text-cyan-400 hover:text-cyan-300 mt-4 inline-block">← DATABASE</Link>
        </div>
      </div>
    );
  }

  const style = CATEGORY_STYLES[doc.category];
  const secColor = doc.secrecy_level ? SECRECY_COLORS[doc.secrecy_level] : null;
  const secLevel = doc.secrecy_level ? SECRECY_ORDER[doc.secrecy_level] || 0 : 0;

  const renderContent = () => {
    let text = doc.content;
    text = text.replace(/■+/g, '<span class="text-red-500/80 bg-red-500/10 px-1 rounded-sm font-bold">■</span>');
    return text;
  };

  return (
    <div className="min-h-full">
      <div className="fixed top-0 left-0 h-0.5 bg-cyan-500/60 z-50 transition-all" style={{ width: `${readingProgress}%` }} />

      {secLevel >= 4 && (
        <div className="fixed inset-0 pointer-events-none z-40">
          {secLevel >= 5 && (
            <div className="absolute inset-0" style={{ animation: 'warning-flash 2s ease-in-out infinite' }} />
          )}
          {secLevel >= 6 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-red-500/10 text-[20vw] font-black rotate-[-30deg] select-none" style={{ animation: 'pulse-slow 3s ease-in-out infinite' }}>
                CLASSIFIED
              </div>
            </div>
          )}
          <div className="absolute inset-2 border-2 border-red-500/20" style={{ animation: 'border-alert 2s ease-in-out infinite' }} />
        </div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: scanPhase >= 2 ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className={`max-w-4xl mx-auto p-6 space-y-6 relative ${secLevel >= 5 ? 'striped-warning' : ''}`}
      >
        {/* Document Header */}
        <div className="border rounded-sm overflow-hidden" style={{ borderColor: style?.colors?.border || '#13203f' }}>
          <div className="flex items-center justify-between px-4 py-2" style={{ background: style?.colors?.bg || '#060f1f' }}>
            <div className="flex items-center gap-2">
              <span className="text-sm">{style?.icon || '■'}</span>
              <span className="text-[11px] font-mono tracking-[0.2em]" style={{ color: style?.colors?.primary || '#94a3b8' }}>
                {doc.category} · ARCHIVE
              </span>
            </div>
            <div className="text-[9px] text-text-muted font-mono">ID: {String(doc.id).padStart(4, '0')}</div>
          </div>

          <div className="p-4 space-y-3">
            <h1 className="text-lg md:text-xl font-bold font-mono tracking-wider" style={{ color: style?.colors?.primary || '#e2e8f0' }}>
              {doc.title}
            </h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[10px] font-mono">
              {[
                { label: 'CATEGORY', value: doc.category, color: style?.colors?.primary || '#94a3b8' },
                { label: 'NATURE', value: doc.nature, color: '#94a3b8' },
                { label: 'VISIBILITY', value: doc.visibility, color: doc.visibility === '机密' ? '#ef4444' : doc.visibility === '受限' ? '#f59e0b' : '#34d399' },
                { label: 'SECRECY', value: doc.secrecy_level ? `LEVEL ${doc.secrecy_level}` : 'NONE', color: secColor?.primary || '#64748b' },
              ].map(({ label, value, color }) => (
                <div key={label} className="border border-border rounded-sm px-2 py-1.5 bg-surface/50">
                  <div className="text-[8px] text-text-muted tracking-wider mb-0.5">{label}</div>
                  <div className="font-mono" style={{ color }}>{value}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 text-[9px] text-text-muted font-mono">
              <span>ARCHIVE ID: ARC-{String(doc.id).padStart(5, '0')}</span>
              <span className="text-border-bright">|</span>
              <span>CONTENT: {doc.content_length} CHARS</span>
              <span className="text-border-bright">|</span>
              <span>LINES: {doc.line_count}</span>
            </div>

            {doc.secrecy_level && secColor && (
              <div className="flex items-center gap-3 p-3 rounded-sm border" style={{
                borderColor: secColor.border,
                backgroundColor: secColor.bg,
              }}>
                <div className="text-xs font-bold font-mono tracking-wider" style={{ color: secColor.primary }}>
                  {SEAL_NAMES[doc.secrecy_level] || `SECRECY LEVEL ${doc.secrecy_level}`}
                </div>
                <div className="flex-1 h-1 rounded-sm overflow-hidden" style={{ background: secColor.border }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(secLevel / 6) * 100}%` }}
                    className="h-full"
                    style={{ background: secColor.primary }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
                <div className="text-[9px] font-mono" style={{ color: secColor.accent }}>{secLevel}/6</div>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div
          className={`border rounded-sm overflow-hidden ${secLevel >= 5 ? 'watermark-pattern' : ''}`}
          style={{ borderColor: style?.colors?.border || '#13203f' }}
        >
          <div className="px-4 py-2 border-b flex items-center justify-between" style={{ borderColor: style?.colors?.border || '#13203f', background: style?.colors?.bg || '#060f1f' }}>
            <span className="text-[10px] font-mono tracking-[0.2em]" style={{ color: style?.colors?.primary || '#94a3b8' }}>
              DOCUMENT CONTENT
            </span>
            <span className="text-[9px] text-text-muted font-mono">
              SIGNAL: {secLevel >= 4 ? 'DEGRADED' : 'CLEAR'}
            </span>
          </div>

          <div className="p-6 md:p-8">
            {scanPhase < 2 ? (
              <div className="space-y-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-4 rounded-sm animate-pulse" style={{
                    background: style?.colors?.primary || '#94a3b8',
                    opacity: 0.1,
                    width: `${60 + Math.random() * 40}%`,
                    animationDelay: `${i * 0.1}s`,
                  }} />
                ))}
                <div className="text-center text-xs text-text-muted font-mono mt-4">DECRYPTING...</div>
              </div>
            ) : (
              <div
                className="font-mono text-sm leading-relaxed whitespace-pre-wrap"
                style={{
                  color: style?.colors?.text || '#e2e8f0',
                  animation: 'decrypt-reveal 0.5s ease-out',
                }}
                dangerouslySetInnerHTML={{ __html: renderContent() }}
              />
            )}
          </div>
        </div>

        {/* Entities */}
        {(doc.entities.organizations.length > 0 || doc.entities.technologies.length > 0 ||
          doc.entities.locations.length > 0 || doc.entities.persons.length > 0 || doc.entities.vessels.length > 0) && (
          <div className="border border-border rounded-sm overflow-hidden">
            <div className="px-4 py-2 border-b border-border bg-surface-elevated">
              <span className="text-[10px] font-mono tracking-[0.2em] text-text-secondary">ASSOCIATED ENTITIES</span>
            </div>
            <div className="p-4 space-y-2">
              {[
                ['ORGANIZATIONS', doc.entities.organizations, 'border-blue-500/20 text-blue-400 bg-blue-500/5'],
                ['PERSONS', doc.entities.persons, 'border-purple-500/20 text-purple-400 bg-purple-500/5'],
                ['LOCATIONS', doc.entities.locations, 'border-orange-500/20 text-orange-400 bg-orange-500/5'],
                ['TECHNOLOGIES', doc.entities.technologies, 'border-green-500/20 text-green-400 bg-green-500/5'],
                ['VESSELS', doc.entities.vessels, 'border-cyan-500/20 text-cyan-400 bg-cyan-500/5'],
              ].map(([label, items, classes]) => {
                if (!items || items.length === 0) return null;
                return (
                  <div key={label as string}>
                    <div className="text-[9px] text-text-muted tracking-wider mb-1">{label}</div>
                    <div className="flex flex-wrap gap-1.5">
                      {(items as string[]).map(item => (
                        <Link key={item} href={`/entities/${encodeSlug(item)}/`}>
                          <span className={`text-[10px] px-2 py-0.5 rounded-sm border font-mono ${classes} hover:opacity-80 transition-opacity`}>
                            {item}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Events */}
        {doc.events.length > 0 && (
          <div className="border border-border rounded-sm overflow-hidden">
            <div className="px-4 py-2 border-b border-border bg-surface-elevated">
              <span className="text-[10px] font-mono tracking-[0.2em] text-yellow-400">RELATED EVENTS</span>
            </div>
            <div className="p-4 flex flex-wrap gap-2">
              {doc.events.map(event => (
                <Link key={event} href={`/events/${encodeSlug(event)}/`}>
                  <span className="text-xs px-3 py-1 rounded-sm border border-yellow-500/20 text-yellow-400 bg-yellow-500/5 font-mono hover:bg-yellow-500/10 transition-colors">
                    {event}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Coordinates */}
        {doc.coordinates.length > 0 && (
          <div className="border border-border rounded-sm overflow-hidden">
            <div className="px-4 py-2 border-b border-border bg-surface-elevated">
              <span className="text-[10px] font-mono tracking-[0.2em] text-cyan-400">COORDINATES</span>
            </div>
            <div className="p-4 space-y-1">
              {doc.coordinates.map((coord, i) => (
                <div key={i} className="text-xs font-mono text-text-secondary">{String.fromCharCode(65 + i)}: {coord}</div>
              ))}
            </div>
          </div>
        )}

        {/* Related Documents */}
        {related.length > 0 && (
          <div className="border border-border rounded-sm overflow-hidden">
            <div className="px-4 py-2 border-b border-border bg-surface-elevated">
              <span className="text-[10px] font-mono tracking-[0.2em] text-green-400">RELATED DOCUMENTS ({related.length})</span>
            </div>
            <div className="divide-y divide-border/50">
              {related.map(rel => {
                const relStyle = CATEGORY_STYLES[rel.category];
                return (
                  <Link key={rel.id} href={`/document/${rel.id}/`}>
                    <div className="px-4 py-2 hover:bg-cyan-500/5 transition-colors flex items-center justify-between">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[9px] px-1.5 py-0.5 rounded-sm border font-mono" style={{
                          color: relStyle?.colors?.primary || '#94a3b8',
                          borderColor: relStyle?.colors?.border || '#13203f',
                        }}>{rel.category}</span>
                        <span className="text-xs text-text-primary font-mono truncate">{rel.title}</span>
                      </div>
                      <span className="text-[9px] text-text-muted font-mono ml-2 flex-shrink-0">ID:{String(rel.id).padStart(4, '0')}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between border-t border-border pt-4">
          <Link href={`/document/${id - 1}/`} className={`text-xs font-mono px-3 py-1.5 border border-border rounded-sm hover:border-cyan-500/30 hover:text-cyan-400 transition-colors ${id <= 1 ? 'opacity-30 pointer-events-none' : ''}`}>
            ← PREV DOCUMENT
          </Link>
          <Link href="/database/" className="text-xs font-mono px-3 py-1.5 border border-border rounded-sm text-text-muted hover:text-cyan-400 transition-colors">
            DATABASE
          </Link>
          <Link href={`/document/${id + 1}/`} className="text-xs font-mono px-3 py-1.5 border border-border rounded-sm hover:border-cyan-500/30 hover:text-cyan-400 transition-colors">
            NEXT DOCUMENT →
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
