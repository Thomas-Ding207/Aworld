'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getDatabase, getAllEvents } from '@/lib/data';
import type { Database } from '@/types';
import { CATEGORY_STYLES } from '@/types';
import { encodeSlug } from '@/lib/slug';

export default function Home() {
  const [db, setDb] = useState<Database | null>(null);
  const [events, setEvents] = useState<string[]>([]);

  useEffect(() => {
    const data = getDatabase();
    setDb(data);
    setEvents(getAllEvents());
  }, []);

  if (!db) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-cyan-400 font-mono text-sm">
          INITIALIZING ARCHIVE TERMINAL...
        </div>
      </div>
    );
  }

  const categories = Object.entries(db.metadata.categories);
  const recentDocs = [...db.documents].sort((a, b) => b.id - a.id).slice(0, 8);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-full space-y-8 p-6 max-w-7xl mx-auto"
    >
      {/* Hero Section */}
      <section className="relative border border-border rounded-sm overflow-hidden">
        <div className="absolute inset-0 noise-bg" />
        <div className="relative z-10 p-8 md:p-12">
          <div className="flex items-start justify-between flex-wrap gap-6">
            <div>
              <div className="text-[10px] text-text-muted tracking-[0.3em] mb-2">
                WORLD ARCHIVE DATABASE // CLASSIFIED INFORMATION SYSTEM
              </div>
              <h1 className="text-3xl md:text-5xl font-bold font-mono tracking-wider text-cyan-400 mb-3">
                机密档案<br />检索终端
              </h1>
              <div className="text-sm text-text-muted font-mono max-w-lg">
                ARCHIVE TERMINAL v3.7.1 — 世界观资料数据库
                <br />
                包含 {db.metadata.total_documents} 份档案 · {Object.keys(db.metadata.categories).length} 个分类
                <br />
                密级范围: I–VI · 最后更新: {db.metadata.parse_date}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: '文档总数', value: db.metadata.total_documents, color: 'text-cyan-400' },
                { label: '分类数', value: Object.keys(db.metadata.categories).length, color: 'text-purple-400' },
                { label: '密级层', value: Object.keys(db.metadata.secrecy_levels).length, color: 'text-red-400' },
              ].map(stat => (
                <div key={stat.label} className="border border-border bg-surface/80 p-3 text-center rounded-sm">
                  <div className={`text-xl font-bold font-mono ${stat.color}`}>{stat.value}</div>
                  <div className="text-[9px] text-text-muted mt-1 tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Terminal Status Bar */}
      <div className="border border-border bg-surface/50 rounded-sm px-4 py-2 flex items-center gap-3 font-mono text-[10px]">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-green-400/80">SYS.STATUS: CONNECTED</span>
        <span className="text-border-bright">|</span>
        <span className="text-text-muted">NODE: DB-PRIMARY-01</span>
        <span className="text-border-bright">|</span>
        <span className="text-text-muted">ENTRIES: <span className="text-cyan-400">{db.metadata.total_documents}</span></span>
        <span className="text-border-bright">|</span>
        <span className="text-text-muted">CLR: <span className="text-yellow-400">L4</span></span>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {[
          { href: '/database/', label: '数据库总览', desc: '浏览全部档案', color: 'border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/5' },
          { href: '/search/', label: '高级检索', desc: '多条件组合搜索', color: 'border-purple-500/30 text-purple-400 hover:bg-purple-500/5' },
          { href: '/timeline/', label: '时间线', desc: '全局事件演化', color: 'border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/5' },
          { href: '/index/', label: '世界观索引', desc: '全部实体与标签', color: 'border-green-500/30 text-green-400 hover:bg-green-500/5' },
        ].map(action => (
          <Link key={action.href} href={action.href}>
            <div className={`border ${action.color} bg-surface/80 p-4 rounded-sm transition-all cursor-pointer h-full`}>
              <div className="text-sm font-bold font-mono tracking-wider mb-1">{action.label}</div>
              <div className="text-[10px] text-text-muted">{action.desc}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Category Portals */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-border" />
          <h2 className="text-xs font-mono tracking-[0.3em] text-text-muted">CLASSIFICATION PORTALS</h2>
          <div className="h-px flex-1 bg-border" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-2">
          {categories.slice(0, 7).map(([name, count]) => {
            const style = CATEGORY_STYLES[name];
            return (
              <Link key={name} href={`/category/${encodeSlug(name)}/`}>
                <div
                  className="border rounded-sm p-3 text-center transition-all cursor-pointer h-full hover:scale-[1.02]"
                  style={{
                    borderColor: style?.colors?.border || '#13203f',
                    backgroundColor: style?.colors?.bg || '#060f1f',
                  }}
                >
                  <div className="text-lg mb-1">{style?.icon || '■'}</div>
                  <div className="text-[10px] font-mono tracking-wider" style={{ color: style?.colors?.primary || '#94a3b8' }}>{name}</div>
                  <div className="text-[9px] text-text-muted mt-1">{count} 份档案</div>
                </div>
              </Link>
            );
          })}
        </div>
        {categories.length > 7 && (
          <Link href="/database/" className="flex justify-center mt-3">
            <span className="text-[10px] text-cyan-400 hover:text-cyan-300 font-mono tracking-wider">
              + {categories.length - 7} MORE CATEGORIES → DATABASE OVERVIEW
            </span>
          </Link>
        )}
      </section>

      {/* Events + Recent */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Events */}
        <section className="border border-border rounded-sm overflow-hidden">
          <div className="bg-surface-elevated px-4 py-2 border-b border-border flex items-center justify-between">
            <span className="text-[10px] font-mono tracking-[0.2em] text-yellow-400">ACTIVE EVENTS</span>
            <Link href="/events/" className="text-[9px] text-text-muted hover:text-cyan-400 font-mono">ALL →</Link>
          </div>
          <div className="divide-y divide-border/50 max-h-[300px] overflow-y-auto">
            {events.slice(0, 10).map(event => (
              <Link key={event} href={`/events/${encodeSlug(event)}/`}>
                <div className="px-4 py-2 hover:bg-cyan-500/5 transition-colors flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/60 flex-shrink-0" />
                    <span className="text-xs text-text-secondary font-mono truncate">{event}</span>
                  </div>
                  <span className="text-[9px] text-text-muted ml-2 flex-shrink-0">
                    {db.documents.filter(d => d.events.includes(event)).length} docs
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Recent Documents */}
        <section className="border border-border rounded-sm overflow-hidden">
          <div className="bg-surface-elevated px-4 py-2 border-b border-border flex items-center justify-between">
            <span className="text-[10px] font-mono tracking-[0.2em] text-green-400">RECENTLY INDEXED</span>
            <Link href="/database/" className="text-[9px] text-text-muted hover:text-cyan-400 font-mono">ALL →</Link>
          </div>
          <div className="divide-y divide-border/50 max-h-[300px] overflow-y-auto">
            {recentDocs.map(doc => {
              const style = CATEGORY_STYLES[doc.category];
              return (
                <Link key={doc.id} href={`/document/${doc.id}/`}>
                  <div className="px-4 py-2.5 hover:bg-cyan-500/5 transition-colors">
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                      <span className="text-[9px] px-1.5 py-0.5 rounded-sm border font-mono" style={{
                        color: style?.colors?.primary || '#94a3b8',
                        borderColor: style?.colors?.border || '#13203f',
                      }}>{doc.category}</span>
                      {doc.secrecy_level && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded-sm border border-red-500/30 text-red-400 font-mono">Lv.{doc.secrecy_level}</span>
                      )}
                    </div>
                    <div className="text-xs font-mono text-text-primary truncate">{doc.title}</div>
                    <div className="text-[9px] text-text-muted mt-0.5 font-mono">ID:{String(doc.id).padStart(4, '0')} · {doc.visibility}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-border pt-6 pb-4 text-center">
        <div className="text-[9px] text-text-muted font-mono tracking-wider space-y-1">
          <div>ARCHIVE TERMINAL v3.7.1 // WORLD ARCHIVE DATABASE SYSTEM</div>
          <div>CLASSIFIED · RESTRICTED ACCESS · SECURE CHANNEL</div>
          <div className="text-cyan-500/30">THIS SYSTEM IS MONITORED. UNAUTHORIZED ACCESS IS PROHIBITED.</div>
        </div>
      </footer>
    </motion.div>
  );
}
