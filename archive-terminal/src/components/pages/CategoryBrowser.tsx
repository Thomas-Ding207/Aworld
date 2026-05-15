'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getDocumentsByCategory } from '@/lib/data';
import type { Document } from '@/types';
import { CATEGORY_STYLES } from '@/types';

export function CategoryBrowser({ category }: { category: string }) {
  const [docs, setDocs] = useState<Document[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');

  useEffect(() => {
    setDocs(getDocumentsByCategory(category));
  }, [category]);

  const style = CATEGORY_STYLES[category];
  if (!style) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="text-4xl mb-4">⚠</div>
          <div className="text-sm font-mono text-text-muted">CATEGORY NOT FOUND</div>
          <div className="text-xs text-text-muted mt-1">{category}</div>
          <Link href="/database/" className="text-xs text-cyan-400 mt-4 inline-block">← DATABASE</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full">
      {/* Category Banner */}
      <div className="relative border-b overflow-hidden" style={{ borderColor: style.colors.border, background: style.colors.bg }}>
        {category === '新闻记录' && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute inset-0" style={{
              background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(56,189,248,0.03) 3px, rgba(56,189,248,0.03) 6px)',
            }} />
          </div>
        )}
        {category === '内部文件' && (
          <div className="absolute right-8 top-1/2 -translate-y-1/2 text-6xl opacity-5 select-none rotate-12 font-black pointer-events-none">INTERNAL</div>
        )}
        {category === '实验报告' && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute w-full h-px bg-cyan-400/20" style={{ top: '50%', animation: 'scan-vertical 3s linear infinite' }} />
          </div>
        )}
        {(category === '机密记录' || category === '机密文件' || category === '机密文档') && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0" style={{ animation: 'warning-flash 3s ease-in-out infinite' }} />
          </div>
        )}

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">{style.icon}</span>
                <div>
                  <h1 className="text-2xl font-bold font-mono tracking-wider" style={{ color: style.colors.primary }}>
                    {category}
                  </h1>
                  <p className="text-xs text-text-muted mt-0.5">{style.description}</p>
                </div>
              </div>
              <div className="flex gap-4 mt-3">
                <div className="text-xs font-mono">
                  <span className="text-text-muted">DOCUMENTS: </span>
                  <span style={{ color: style.colors.primary }}>{docs.length}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setViewMode('list')}
                className={`px-3 py-1 text-[10px] font-mono border rounded-sm ${viewMode === 'list' ? 'border-current' : 'border-border text-text-muted'}`}
                style={viewMode === 'list' ? { color: style.colors.primary } : {}}>
                LIST
              </button>
              <button onClick={() => setViewMode('grid')}
                className={`px-3 py-1 text-[10px] font-mono border rounded-sm ${viewMode === 'grid' ? 'border-current' : 'border-border text-text-muted'}`}
                style={viewMode === 'grid' ? { color: style.colors.primary } : {}}>
                GRID
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Documents */}
      <div className="max-w-7xl mx-auto p-6">
        {viewMode === 'list' ? (
          <div className="space-y-2">
            {docs.map((doc, i) => (
              <motion.div key={doc.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}>
                <Link href={`/document/${doc.id}/`}>
                  <div className="border rounded-sm p-4 hover:bg-surface-elevated transition-all group" style={{ borderColor: style.colors.border }}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[9px] font-mono text-text-muted">ID:{String(doc.id).padStart(4, '0')}</span>
                          {doc.secrecy_level && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded-sm border border-red-500/30 text-red-400 font-mono">Lv.{doc.secrecy_level}</span>
                          )}
                          <span className="text-[9px] text-text-muted font-mono">{doc.visibility}</span>
                        </div>
                        <h3 className="text-sm font-mono group-hover:text-cyan-300 transition-colors" style={{ color: style.colors.text }}>
                          {doc.title}
                        </h3>
                        <p className="text-xs text-text-muted mt-1 line-clamp-2 font-mono">{doc.content.slice(0, 120)}...</p>
                        {doc.events.length > 0 && (
                          <div className="flex gap-1 mt-2">
                            {doc.events.map(e => (
                              <span key={e} className="text-[9px] px-1.5 py-0.5 rounded-sm bg-yellow-500/5 border border-yellow-500/10 text-yellow-400/70 font-mono">{e}</span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-[9px] text-text-muted font-mono">{doc.content_length}c</div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {docs.map((doc, i) => (
              <motion.div key={doc.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <Link href={`/document/${doc.id}/`}>
                  <div className="border rounded-sm p-4 h-full hover:scale-[1.02] transition-transform" style={{ borderColor: style.colors.border, background: style.colors.bg }}>
                    <div className="text-xs font-mono" style={{ color: style.colors.primary }}>{String(doc.id).padStart(4, '0')}</div>
                    <h3 className="text-sm font-mono mt-2 mb-2" style={{ color: style.colors.text }}>{doc.title}</h3>
                    <p className="text-[10px] text-text-muted line-clamp-3 font-mono">{doc.content.slice(0, 100)}...</p>
                    <div className="flex gap-1 mt-3">
                      {doc.secrecy_level && (
                        <span className="text-[8px] px-1.5 py-0.5 rounded-sm border border-red-500/20 text-red-400 font-mono">Lv.{doc.secrecy_level}</span>
                      )}
                      <span className="text-[8px] px-1.5 py-0.5 rounded-sm border border-border text-text-muted font-mono">{doc.visibility}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
