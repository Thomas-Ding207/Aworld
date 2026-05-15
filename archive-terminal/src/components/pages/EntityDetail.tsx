'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getAllDocuments } from '@/lib/data';
import type { Document } from '@/types';
import { CATEGORY_STYLES } from '@/types';
import { encodeSlug } from '@/lib/slug';

export function EntityDetail({ entity }: { entity: string }) {
  const [docs, setDocs] = useState<Document[]>([]);

  useEffect(() => {
    const allDocs = getAllDocuments();
    setDocs(allDocs.filter(d =>
      d.entities.organizations.includes(entity) ||
      d.entities.persons.includes(entity) ||
      d.entities.locations.includes(entity) ||
      d.entities.technologies.includes(entity) ||
      d.entities.vessels.includes(entity)
    ));
  }, [entity]);

  const entityType = docs.length > 0
    ? (docs[0].entities.organizations.includes(entity) ? 'Organization' :
       docs[0].entities.persons.includes(entity) ? 'Person' :
       docs[0].entities.locations.includes(entity) ? 'Location' :
       docs[0].entities.technologies.includes(entity) ? 'Technology' : 'Vessel')
    : 'Entity';

  const allEvents = new Set<string>();
  for (const doc of docs) {
    for (const e of doc.events) allEvents.add(e);
  }

  return (
    <div className="min-h-full p-6 max-w-7xl mx-auto space-y-6">
      <div className="border-b border-border pb-4">
        <Link href="/entities/" className="text-xs text-text-muted hover:text-cyan-400 font-mono">← ENTITY INDEX</Link>
        <div className="flex items-center gap-3 mt-2">
          <h1 className="text-xl font-bold font-mono tracking-wider text-blue-400">{entity}</h1>
          <span className="text-[10px] px-2 py-0.5 rounded-sm border border-border text-text-muted font-mono">{entityType}</span>
        </div>
        <p className="text-xs text-text-muted mt-1">{docs.length} related document{docs.length !== 1 ? 's' : ''}</p>
      </div>

      {allEvents.size > 0 && (
        <div className="border border-border rounded-sm p-3">
          <div className="text-[10px] text-text-muted tracking-wider mb-2">RELATED EVENTS</div>
          <div className="flex flex-wrap gap-1.5">
            {Array.from(allEvents).map(e => (
              <Link key={e} href={`/events/${encodeSlug(e)}/`}>
                <span className="text-[10px] px-2 py-0.5 rounded-sm border border-yellow-500/20 text-yellow-400 font-mono hover:bg-yellow-500/10 transition-colors">{e}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-2">
        <h2 className="text-xs font-mono tracking-wider text-text-secondary">RELATED DOCUMENTS ({docs.length})</h2>
        {docs.map((doc, i) => {
          const st = CATEGORY_STYLES[doc.category];
          return (
            <motion.div key={doc.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.02 }}>
              <Link href={`/document/${doc.id}/`}>
                <div className="border border-border hover:border-blue-500/20 rounded-sm p-3 transition-all">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-[9px] px-1.5 py-0.5 rounded-sm border font-mono" style={{ color: st?.colors?.primary, borderColor: st?.colors?.border }}>
                      {doc.category}
                    </span>
                    <span className="text-[9px] text-text-muted font-mono">ID:{String(doc.id).padStart(4, '0')}</span>
                    {doc.secrecy_level && <span className="text-[9px] text-red-400 font-mono">Lv.{doc.secrecy_level}</span>}
                    {doc.events.length > 0 && <span className="text-[9px] text-yellow-400/70 font-mono">{doc.events[0]}</span>}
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
