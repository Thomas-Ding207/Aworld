'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { encodeSlug } from '@/lib/slug';
import {
  getAllCategories,
  getAllEvents,
  getAllOrganizations,
  getAllEntities,
  getAllLocations,
  getAllTechnologies,
  getAllVessels,
  getSecrecyLevels,
  getVisibilities,
  getNatures,
} from '@/lib/data';

export default function WorldIndexPage() {
  const [activeSection, setActiveSection] = useState<'all' | 'categories' | 'events' | 'entities' | 'tags'>('all');

  const sections = {
    categories: { title: '分类索引', data: getAllCategories(), href: '/category', color: 'text-cyan-400' },
    events: { title: '事件索引', data: getAllEvents(), href: '/events', color: 'text-yellow-400' },
    entities: {
      title: '实体索引',
      data: [
        ...getAllOrganizations().map(o => ({ name: o, type: 'ORG' })),
        ...getAllEntities().map(e => ({ name: e, type: 'PER' })),
        ...getAllLocations().map(l => ({ name: l, type: 'LOC' })),
        ...getAllTechnologies().map(t => ({ name: t, type: 'TEC' })),
        ...getAllVessels().map(v => ({ name: v, type: 'VES' })),
      ],
      href: '/entities',
      color: 'text-blue-400',
    },
    tags: {
      title: '标签索引',
      data: [
        ...getSecrecyLevels().map(s => ({ name: `SECRECY: Lv.${s}`, type: 'SEC' })),
        ...getVisibilities().map(v => ({ name: `VISIBILITY: ${v}`, type: 'VIS' })),
        ...getNatures().map(n => ({ name: `NATURE: ${n}`, type: 'NAT' })),
      ],
      href: '/search',
      color: 'text-purple-400',
    },
  };

  return (
    <div className="min-h-full p-6 max-w-7xl mx-auto space-y-6">
      <div className="border-b border-border pb-4">
        <h1 className="text-xl font-bold font-mono tracking-wider text-green-400 mb-1">
          ▣ WORLD INDEX
        </h1>
        <p className="text-xs text-text-muted">世界观全局索引 · 快速导航</p>
      </div>

      {/* Section tabs */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(sections).map(([key, { title, data, color }]) => (
          <button
            key={key}
            onClick={() => setActiveSection(activeSection === key ? 'all' : key as typeof activeSection)}
            className={`text-[10px] px-3 py-1.5 rounded-sm border font-mono transition-colors ${
              activeSection === key || activeSection === 'all'
                ? `${color} border-current bg-surface-elevated`
                : 'text-text-muted border-border hover:text-text-primary'
            }`}
          >
            {title} ({Array.isArray(data) ? data.length : 0})
          </button>
        ))}
      </div>

      {/* Index content */}
      {(activeSection === 'all' || activeSection === 'categories') && (
        <SectionBlock title="CATEGORIES" color="text-cyan-400" count={getAllCategories().length}>
          <div className="flex flex-wrap gap-2">
            {getAllCategories().map(cat => (
              <Link key={cat} href={`/category/${encodeSlug(cat)}/`}>
                <span className="text-xs px-3 py-1.5 rounded-sm border border-border hover:border-cyan-500/30 text-text-secondary hover:text-cyan-400 font-mono transition-colors">
                  {cat}
                </span>
              </Link>
            ))}
          </div>
        </SectionBlock>
      )}

      {(activeSection === 'all' || activeSection === 'events') && (
        <SectionBlock title="EVENTS" color="text-yellow-400" count={getAllEvents().length}>
          <div className="flex flex-wrap gap-2">
            {getAllEvents().map(event => (
              <Link key={event} href={`/events/${encodeSlug(event)}/`}>
                <span className="text-xs px-3 py-1.5 rounded-sm border border-border hover:border-yellow-500/30 text-text-secondary hover:text-yellow-400 font-mono transition-colors">
                  {event}
                </span>
              </Link>
            ))}
          </div>
        </SectionBlock>
      )}

      {(activeSection === 'all' || activeSection === 'entities') && (
        <>
          <SectionBlock title="ORGANIZATIONS" color="text-blue-400" count={getAllOrganizations().length}>
            <div className="flex flex-wrap gap-1.5">
              {getAllOrganizations().map(org => (
                <Link key={org} href={`/entities/${encodeSlug(org)}/`}>
                  <span className="text-[10px] px-2 py-1 rounded-sm border border-blue-500/10 text-blue-400/80 hover:bg-blue-500/5 font-mono transition-colors">
                    {org}
                  </span>
                </Link>
              ))}
            </div>
          </SectionBlock>
          <SectionBlock title="LOCATIONS" color="text-orange-400" count={getAllLocations().length}>
            <div className="flex flex-wrap gap-1.5">
              {getAllLocations().map(loc => (
                <Link key={loc} href={`/entities/${encodeSlug(loc)}/`}>
                  <span className="text-[10px] px-2 py-1 rounded-sm border border-orange-500/10 text-orange-400/80 hover:bg-orange-500/5 font-mono transition-colors">
                    {loc}
                  </span>
                </Link>
              ))}
            </div>
          </SectionBlock>
          <SectionBlock title="TECHNOLOGIES" color="text-green-400" count={getAllTechnologies().length}>
            <div className="flex flex-wrap gap-1.5">
              {getAllTechnologies().map(tech => (
                <Link key={tech} href={`/entities/${encodeSlug(tech)}/`}>
                  <span className="text-[10px] px-2 py-1 rounded-sm border border-green-500/10 text-green-400/80 hover:bg-green-500/5 font-mono transition-colors">
                    {tech}
                  </span>
                </Link>
              ))}
            </div>
          </SectionBlock>
        </>
      )}

      {(activeSection === 'all' || activeSection === 'tags') && (
        <SectionBlock title="METADATA TAGS" color="text-purple-400" count={getSecrecyLevels().length + getVisibilities().length + getNatures().length}>
          <div className="space-y-3">
            <div>
              <div className="text-[10px] text-text-muted mb-1">SECRECY LEVELS</div>
              <div className="flex flex-wrap gap-1.5">
                {getSecrecyLevels().map(s => (
                  <span key={s} className="text-[10px] px-2 py-1 rounded-sm border border-red-500/10 text-red-400/80 font-mono">Lv.{s}</span>
                ))}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-text-muted mb-1">VISIBILITY</div>
              <div className="flex flex-wrap gap-1.5">
                {getVisibilities().map(v => (
                  <span key={v} className="text-[10px] px-2 py-1 rounded-sm border border-border text-text-secondary font-mono">{v}</span>
                ))}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-text-muted mb-1">NATURE</div>
              <div className="flex flex-wrap gap-1.5">
                {getNatures().map(n => (
                  <span key={n} className="text-[10px] px-2 py-1 rounded-sm border border-border text-text-secondary font-mono">{n}</span>
                ))}
              </div>
            </div>
          </div>
        </SectionBlock>
      )}
    </div>
  );
}

function SectionBlock({ title, color, count, children }: {
  title: string;
  color: string;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="border border-border rounded-sm overflow-hidden"
    >
      <div className="px-4 py-2 border-b border-border bg-surface-elevated flex items-center justify-between">
        <span className={`text-[10px] font-mono tracking-[0.2em] ${color}`}>{title}</span>
        <span className="text-[9px] text-text-muted font-mono">{count} entries</span>
      </div>
      <div className="p-4">{children}</div>
    </motion.div>
  );
}
