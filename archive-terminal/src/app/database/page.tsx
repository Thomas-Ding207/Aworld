'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { getDatabase } from '@/lib/data';
import type { Database } from '@/types';
import { CATEGORY_STYLES } from '@/types';
import { encodeSlug } from '@/lib/slug';

export default function DatabasePage() {
  const [db, setDb] = useState<Database | null>(null);
  const [sortBy, setSortBy] = useState<'category' | 'id'>('category');
  const [filterVis, setFilterVis] = useState<string>('all');

  useEffect(() => { setDb(getDatabase()); }, []);

  if (!db) {
    return (
      <div className="flex items-center justify-center h-48">
        <div className="text-cyan-400 font-mono text-sm terminal-cursor">LOADING DATABASE</div>
      </div>
    );
  }

  const filtered = filterVis === 'all'
    ? db.documents
    : db.documents.filter(d => d.visibility === filterVis);

  const grouped = new Map<string, typeof db.documents>();
  if (sortBy === 'category') {
    for (const doc of filtered) {
      if (!grouped.has(doc.category)) grouped.set(doc.category, []);
      grouped.get(doc.category)!.push(doc);
    }
  }

  const visStats = db.metadata.visibility_status;

  return (
    <div className="min-h-full p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="border-b border-border pb-4">
        <h1 className="text-xl font-bold font-mono tracking-wider text-cyan-400 mb-1">
          ◈ DATABASE OVERVIEW
        </h1>
        <p className="text-xs text-text-muted">
          共 {db.metadata.total_documents} 份档案 · {Object.keys(db.metadata.categories).length} 个分类
        </p>
      </div>

      {/* Stats Dashboard */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'TOTAL DOCUMENTS', value: db.metadata.total_documents, color: 'text-cyan-400' },
          { label: 'CATEGORIES', value: Object.keys(db.metadata.categories).length, color: 'text-purple-400' },
          { label: 'EVENTS', value: Object.keys(new Set(db.documents.flatMap(d => d.events))).length, color: 'text-yellow-400' },
          { label: 'ENTITIES', value: Object.keys(new Set(db.documents.flatMap(d => d.entities.organizations))).length, color: 'text-blue-400' },
        ].map(stat => (
          <div key={stat.label} className="border border-border bg-surface rounded-sm p-4">
            <div className={`text-2xl font-bold font-mono ${stat.color}`}>{stat.value}</div>
            <div className="text-[9px] text-text-muted tracking-wider mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Category Distribution */}
      <div className="border border-border rounded-sm p-4">
        <h3 className="text-xs font-mono tracking-wider text-text-secondary mb-3">CATEGORY DISTRIBUTION</h3>
        <div className="space-y-2">
          {Object.entries(db.metadata.categories).map(([name, count]) => {
            const style = CATEGORY_STYLES[name];
            const pct = ((count / db.metadata.total_documents) * 100).toFixed(1);
            return (
              <Link key={name} href={`/category/${encodeSlug(name)}/`}>
                <div className="flex items-center gap-3 group hover:bg-cyan-500/5 rounded-sm px-2 py-1 transition-colors">
                  <span className="text-sm w-6 text-center">{style?.icon || '■'}</span>
                  <span className="text-xs font-mono text-text-primary w-20 truncate">{name}</span>
                  <div className="flex-1 h-3 bg-surface rounded-sm overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full rounded-sm"
                      style={{ backgroundColor: style?.colors?.primary || '#94a3b8' }}
                    />
                  </div>
                  <span className="text-[10px] text-text-muted font-mono w-8 text-right">{count}</span>
                  <span className="text-[9px] text-text-muted w-12 text-right">{pct}%</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Visibility Stats */}
      <div className="border border-border rounded-sm p-4">
        <h3 className="text-xs font-mono tracking-wider text-text-secondary mb-3">VISIBILITY STATUS</h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterVis('all')}
            className={`text-[10px] px-3 py-1 rounded-sm border font-mono transition-colors ${
              filterVis === 'all' ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' : 'border-border text-text-muted hover:text-text-primary'
            }`}
          >
            ALL ({db.metadata.total_documents})
          </button>
          {Object.entries(visStats).map(([name, count]) => (
            <button
              key={name}
              onClick={() => setFilterVis(name)}
              className={`text-[10px] px-3 py-1 rounded-sm border font-mono transition-colors ${
                filterVis === name ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' : 'border-border text-text-muted hover:text-text-primary'
              }`}
            >
              {name} ({count})
            </button>
          ))}
        </div>
      </div>

      {/* Document Table */}
      <div className="border border-border rounded-sm overflow-hidden">
        <div className="bg-surface-elevated px-4 py-2 border-b border-border flex items-center justify-between">
          <span className="text-[10px] font-mono tracking-[0.2em] text-text-secondary">ALL DOCUMENTS</span>
          <div className="flex gap-2">
            <button
              onClick={() => setSortBy('category')}
              className={`text-[10px] px-2 py-0.5 rounded-sm font-mono ${sortBy === 'category' ? 'bg-cyan-500/10 text-cyan-400' : 'text-text-muted'}`}
            >
              BY CATEGORY
            </button>
            <button
              onClick={() => setSortBy('id')}
              className={`text-[10px] px-2 py-0.5 rounded-sm font-mono ${sortBy === 'id' ? 'bg-cyan-500/10 text-cyan-400' : 'text-text-muted'}`}
            >
              BY ID
            </button>
          </div>
        </div>
        <div className="divide-y divide-border/50 max-h-[600px] overflow-y-auto">
          {sortBy === 'category' ? (
            Array.from(grouped.entries()).map(([cat, docs]) => {
              const style = CATEGORY_STYLES[cat];
              return (
                <div key={cat}>
                  <div className="px-4 py-1.5 bg-surface-elevated/50 flex items-center gap-2 sticky top-0 z-10">
                    <span className="text-sm">{style?.icon || '■'}</span>
                    <span className="text-[10px] font-mono tracking-wider" style={{ color: style?.colors?.primary || '#94a3b8' }}>
                      {cat}
                    </span>
                    <span className="text-[9px] text-text-muted">({docs.length})</span>
                  </div>
                  {docs.map(doc => (
                    <Link key={doc.id} href={`/document/${doc.id}/`}>
                      <div className="px-6 py-1.5 hover:bg-cyan-500/5 transition-colors flex items-center justify-between">
                        <span className="text-xs text-text-primary font-mono truncate flex-1">{doc.title}</span>
                        <span className="text-[9px] text-text-muted font-mono flex-shrink-0 ml-4">
                          ID:{String(doc.id).padStart(4, '0')} · {doc.visibility}
                          {doc.secrecy_level && ` · Lv.${doc.secrecy_level}`}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              );
            })
          ) : (
            filtered.map(doc => {
              const style = CATEGORY_STYLES[doc.category];
              return (
                <Link key={doc.id} href={`/document/${doc.id}/`}>
                  <div className="px-4 py-1.5 hover:bg-cyan-500/5 transition-colors flex items-center justify-between">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <span className="text-[9px] text-text-muted font-mono">{String(doc.id).padStart(4, '0')}</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded-sm border font-mono" style={{
                        color: style?.colors?.primary || '#94a3b8',
                        borderColor: style?.colors?.border || '#13203f',
                      }}>
                        {doc.category}
                      </span>
                      <span className="text-xs text-text-primary font-mono truncate">{doc.title}</span>
                    </div>
                    <span className="text-[9px] text-text-muted font-mono flex-shrink-0 ml-4">
                      {doc.visibility}{doc.secrecy_level ? ` · Lv.${doc.secrecy_level}` : ''}
                    </span>
                  </div>
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
