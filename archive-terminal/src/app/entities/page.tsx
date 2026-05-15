'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { encodeSlug } from '@/lib/slug';
import {
  getAllOrganizations,
  getAllEntities,
  getAllLocations,
  getAllTechnologies,
  getAllVessels,
  getAllDocuments,
} from '@/lib/data';

type TabKey = 'organizations' | 'persons' | 'locations' | 'technologies' | 'vessels';

export default function EntitiesPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('organizations');
  const [docs] = useState(() => getAllDocuments());

  const entityMap: Record<TabKey, { data: string[]; label: string; color: string }> = {
    organizations: { data: getAllOrganizations(), label: 'ORGANIZATIONS', color: 'text-blue-400' },
    persons: { data: getAllEntities(), label: 'PERSONS', color: 'text-purple-400' },
    locations: { data: getAllLocations(), label: 'LOCATIONS', color: 'text-orange-400' },
    technologies: { data: getAllTechnologies(), label: 'TECHNOLOGIES', color: 'text-green-400' },
    vessels: { data: getAllVessels(), label: 'VESSELS', color: 'text-cyan-400' },
  };

  const countDocs = (entity: string, field: string) => {
    return docs.filter(d => {
      const arr = field === 'organizations' ? d.entities.organizations :
        field === 'persons' ? d.entities.persons :
        field === 'locations' ? d.entities.locations :
        field === 'technologies' ? d.entities.technologies :
        d.entities.vessels;
      return arr.includes(entity);
    }).length;
  };

  const current = entityMap[activeTab];

  return (
    <div className="min-h-full p-6 max-w-7xl mx-auto space-y-6">
      <div className="border-b border-border pb-4">
        <h1 className="text-xl font-bold font-mono tracking-wider text-blue-400 mb-1">
          ◫ ENTITY INDEX
        </h1>
        <p className="text-xs text-text-muted">全世界观实体索引</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(Object.keys(entityMap) as TabKey[]).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-[10px] px-3 py-1.5 rounded-sm border font-mono transition-colors ${
              activeTab === tab
                ? `${entityMap[tab].color} border-current bg-surface-elevated`
                : 'text-text-muted border-border hover:text-text-primary'
            }`}
          >
            {entityMap[tab].label} ({entityMap[tab].data.length})
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {current.data.map((entity, i) => {
          const count = countDocs(entity, activeTab);
          return (
            <motion.div
              key={entity}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
            >
              <Link href={`/entities/${encodeSlug(entity)}/`}>
                <div className="border border-border hover:border-current rounded-sm p-3 transition-all hover:bg-surface-elevated">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-mono ${current.color}`}>{entity}</span>
                    <span className="text-[9px] text-text-muted font-mono">{count} doc{count !== 1 ? 's' : ''}</span>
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
