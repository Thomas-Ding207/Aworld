'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getAllDocuments } from '@/lib/data';
import type { Document } from '@/types';
import { CATEGORY_STYLES } from '@/types';
import { encodeSlug } from '@/lib/slug';

export function EventDetail({ event }: { event: string }) {
  const [docs, setDocs] = useState<Document[]>([]);

  useEffect(() => {
    const allDocs = getAllDocuments();
    setDocs(allDocs.filter(d => d.events.includes(event)));
  }, [event]);

  const organizations = new Set<string>();
  const technologies = new Set<string>();
  const locations = new Set<string>();
  const persons = new Set<string>();
  const vessels = new Set<string>();
  const relatedEvents = new Set<string>();

  for (const doc of docs) {
    for (const org of doc.entities.organizations) organizations.add(org);
    for (const tech of doc.entities.technologies) technologies.add(tech);
    for (const loc of doc.entities.locations) locations.add(loc);
    for (const p of doc.entities.persons) persons.add(p);
    for (const v of doc.entities.vessels) vessels.add(v);
    for (const e of doc.events) { if (e !== event) relatedEvents.add(e); }
  }

  return (
    <div className="min-h-full p-6 max-w-7xl mx-auto space-y-6">
      <div className="border-b border-border pb-4">
        <Link href="/events/" className="text-xs text-text-muted hover:text-cyan-400 font-mono">← ALL EVENTS</Link>
        <h1 className="text-xl font-bold font-mono tracking-wider text-yellow-400 mt-2 mb-1">{event}</h1>
        <p className="text-xs text-text-muted">{docs.length} related document{docs.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          ['ORGANIZATIONS', Array.from(organizations), 'text-blue-400'],
          ['PERSONS', Array.from(persons), 'text-purple-400'],
          ['LOCATIONS', Array.from(locations), 'text-orange-400'],
          ['TECHNOLOGIES', Array.from(technologies), 'text-green-400'],
          ['VESSELS', Array.from(vessels), 'text-cyan-400'],
          ['RELATED EVENTS', Array.from(relatedEvents), 'text-yellow-400'],
        ].map(([label, items, color]) => {
          if (items.length === 0) return null;
          return (
            <div key={label as string} className="border border-border rounded-sm p-3">
              <div className="text-[10px] text-text-muted tracking-wider mb-2">{label}</div>
              <div className="flex flex-wrap gap-1">
                {(items as string[]).map(item => (
                  <Link key={item} href={`/entities/${encodeSlug(item)}/`}>
                    <span className={`text-[10px] px-2 py-0.5 rounded-sm border border-border font-mono ${color} hover:opacity-80`}>{item}</span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="space-y-2">
        <h2 className="text-xs font-mono tracking-wider text-text-secondary">RELATED DOCUMENTS</h2>
        {docs.map((doc, i) => {
          const st = CATEGORY_STYLES[doc.category];
          return (
            <motion.div key={doc.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.02 }}>
              <Link href={`/document/${doc.id}/`}>
                <div className="border border-border hover:border-yellow-500/20 rounded-sm p-3 transition-all">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[9px] px-1.5 py-0.5 rounded-sm border font-mono" style={{ color: st?.colors?.primary, borderColor: st?.colors?.border }}>
                      {doc.category}
                    </span>
                    <span className="text-[9px] text-text-muted font-mono">ID:{String(doc.id).padStart(4, '0')}</span>
                    {doc.secrecy_level && <span className="text-[9px] text-red-400 font-mono">Lv.{doc.secrecy_level}</span>}
                  </div>
                  <h3 className="text-sm font-mono">{doc.title}</h3>
                  <p className="text-xs text-text-muted mt-1 line-clamp-1">{doc.content.slice(0, 100)}</p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
