'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  searchDocuments,
  getAllCategories,
  getSecrecyLevels,
  getVisibilities,
  getNatures,
  getAllEvents,
  getAllOrganizations,
  getAllLocations,
  getAllTechnologies,
  getAllVessels,
  getAllEntities,
} from '@/lib/data';
import type { SearchFilters, Document } from '@/types';
import { CATEGORY_STYLES } from '@/types';

export default function SearchPage() {
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    categories: [],
    secrecy_levels: [],
    visibilities: [],
    natures: [],
    events: [],
    entities: [],
    organizations: [],
    locations: [],
    technologies: [],
    vessels: [],
  });
  const [results, setResults] = useState<Document[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);

  const allFilters = useMemo(() => ({
    categories: getAllCategories(),
    secrecy_levels: getSecrecyLevels(),
    visibilities: getVisibilities(),
    natures: getNatures(),
    events: getAllEvents(),
    entities: getAllEntities(),
    organizations: getAllOrganizations(),
    locations: getAllLocations(),
    technologies: getAllTechnologies(),
    vessels: getAllVessels(),
  }), []);

  const activeFilterCount = useMemo(() => {
    let count = filters.categories.length + filters.secrecy_levels.length +
      filters.visibilities.length + filters.natures.length + filters.events.length +
      filters.entities.length + filters.organizations.length +
      filters.locations.length + filters.technologies.length + filters.vessels.length;
    return count;
  }, [filters]);

  const handleSearch = useCallback(() => {
    const docs = searchDocuments(filters);
    setResults(docs);
    if (filters.query.trim() && !searchHistory.includes(filters.query.trim())) {
      setSearchHistory(prev => [filters.query.trim(), ...prev].slice(0, 10));
    }
  }, [filters, searchHistory]);

  useEffect(() => {
    handleSearch();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleFilter = (key: keyof SearchFilters, value: string) => {
    setFilters(prev => {
      const arr = prev[key] as string[];
      if (arr.includes(value)) {
        return { ...prev, [key]: arr.filter(v => v !== value) };
      }
      return { ...prev, [key]: [...arr, value] };
    });
  };

  const clearFilters = () => {
    setFilters({
      query: '',
      categories: [],
      secrecy_levels: [],
      visibilities: [],
      natures: [],
      events: [],
      entities: [],
      organizations: [],
      locations: [],
      technologies: [],
      vessels: [],
    });
  };

  const highlightMatch = (text: string, query: string) => {
    if (!query.trim()) return text;
    const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase()
        ? <mark key={i} className="bg-cyan-500/30 text-cyan-200 px-0.5">{part}</mark>
        : part
    );
  };

  const FilterGroup = ({ label, values, filterKey }: { label: string; values: string[]; filterKey: keyof SearchFilters }) => {
    if (values.length === 0) return null;
    return (
      <div className="space-y-1">
        <div className="text-[10px] text-text-muted tracking-wider">{label}</div>
        <div className="flex flex-wrap gap-1">
          {values.map(v => {
            const active = (filters[filterKey] as string[]).includes(v);
            return (
              <button
                key={v}
                onClick={() => toggleFilter(filterKey, v)}
                className={`text-[10px] px-2 py-0.5 rounded-sm border transition-colors font-mono ${
                  active
                    ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
                    : 'border-border text-text-muted hover:border-text-muted'
                }`}
              >
                {v}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-full p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="border-b border-border pb-4">
        <h1 className="text-xl font-bold font-mono tracking-wider text-cyan-400 mb-1">
          ⌕ ADVANCED SEARCH
        </h1>
        <p className="text-xs text-text-muted">情报数据库检索系统 · 支持多条件组合筛选</p>
      </div>

      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <input
            type="text"
            value={filters.query}
            onChange={e => setFilters(prev => ({ ...prev, query: e.target.value }))}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
            placeholder="输入关键词进行检索..."
            className="w-full bg-surface border border-border px-4 py-2.5 text-sm font-mono text-text-primary placeholder-text-muted focus:border-cyan-500/50 focus:outline-none rounded-sm"
          />
          {filters.query && (
            <button
              onClick={() => setFilters(prev => ({ ...prev, query: '' }))}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
            >
              ×
            </button>
          )}
        </div>
        <button
          onClick={handleSearch}
          className="px-6 py-2.5 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono text-sm hover:bg-cyan-500/20 transition-colors rounded-sm"
        >
          SEARCH
        </button>
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className={`px-4 py-2.5 border font-mono text-sm rounded-sm transition-colors ${
            showAdvanced
              ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
              : 'border-border text-text-muted hover:text-text-primary'
          }`}
        >
          FILTERS {activeFilterCount > 0 && `(${activeFilterCount})`}
        </button>
      </div>

      {/* Search History */}
      {searchHistory.length > 0 && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-[9px] text-text-muted tracking-wider">HISTORY:</span>
          {searchHistory.map(h => (
            <button
              key={h}
              onClick={() => setFilters(prev => ({ ...prev, query: h }))}
              className="text-[10px] text-text-muted hover:text-cyan-400 font-mono border border-border px-2 py-0.5 rounded-sm transition-colors"
            >
              {h}
            </button>
          ))}
        </div>
      )}

      {/* Advanced Filters */}
      <AnimatePresence>
        {showAdvanced && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="border border-border rounded-sm p-4 space-y-4 bg-surface/50">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono tracking-wider text-cyan-400">FILTER CONDITIONS</span>
                <button onClick={clearFilters} className="text-[10px] text-red-400 hover:text-red-300 font-mono">
                  CLEAR ALL
                </button>
              </div>
              <FilterGroup label="CATEGORY" values={allFilters.categories} filterKey="categories" />
              <FilterGroup label="SECRECY LEVEL" values={allFilters.secrecy_levels} filterKey="secrecy_levels" />
              <FilterGroup label="VISIBILITY" values={allFilters.visibilities} filterKey="visibilities" />
              <FilterGroup label="NATURE" values={allFilters.natures} filterKey="natures" />
              <FilterGroup label="EVENTS" values={allFilters.events} filterKey="events" />
              <FilterGroup label="ORGANIZATIONS" values={allFilters.organizations} filterKey="organizations" />
              <FilterGroup label="LOCATIONS" values={allFilters.locations} filterKey="locations" />
              <FilterGroup label="TECHNOLOGIES" values={allFilters.technologies} filterKey="technologies" />
              <FilterGroup label="VESSELS" values={allFilters.vessels} filterKey="vessels" />
              <FilterGroup label="PERSONS" values={allFilters.entities} filterKey="entities" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono text-text-muted">
            {results.length} RESULT{results.length !== 1 ? 'S' : ''} FOUND
          </span>
          {activeFilterCount > 0 && (
            <span className="text-[10px] text-yellow-400 font-mono">
              {activeFilterCount} active filter{activeFilterCount > 1 ? 's' : ''}
            </span>
          )}
        </div>

        <div className="space-y-2">
          {results.map((doc, i) => {
            const style = CATEGORY_STYLES[doc.category];
            return (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
              >
                <Link href={`/document/${doc.id}/`}>
                  <div className="border border-border hover:border-cyan-500/30 bg-surface/50 hover:bg-surface-elevated transition-all rounded-sm p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-[9px] px-1.5 py-0.5 rounded-sm border font-mono" style={{
                            color: style?.colors?.primary || '#94a3b8',
                            borderColor: style?.colors?.border || '#13203f',
                          }}>
                            {doc.category}
                          </span>
                          {doc.secrecy_level && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded-sm border border-red-500/30 text-red-400 font-mono">
                              Lv.{doc.secrecy_level}
                            </span>
                          )}
                          <span className="text-[9px] text-text-muted font-mono">ID:{String(doc.id).padStart(4, '0')}</span>
                        </div>
                        <h3 className="text-sm font-mono text-text-primary mb-1">
                          {filters.query ? highlightMatch(doc.title, filters.query) : doc.title}
                        </h3>
                        <p className="text-xs text-text-muted line-clamp-2 font-mono">
                          {filters.query
                            ? highlightMatch(doc.content.slice(0, 150), filters.query)
                            : doc.content.slice(0, 150)
                          }
                          {doc.content.length > 150 && '...'}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-[10px] text-text-muted">{doc.visibility}</div>
                        {doc.events.length > 0 && (
                          <div className="text-[9px] text-yellow-500/70 mt-1">{doc.events[0]}</div>
                        )}
                      </div>
                    </div>
                    {/* Entity chips */}
                    <div className="flex flex-wrap gap-1 mt-2">
                      {doc.entities.organizations.slice(0, 3).map(org => (
                        <span key={org} className="text-[9px] px-1.5 py-0.5 rounded-sm bg-blue-500/5 border border-blue-500/10 text-blue-400/70">
                          {org}
                        </span>
                      ))}
                      {doc.entities.technologies.slice(0, 3).map(tech => (
                        <span key={tech} className="text-[9px] px-1.5 py-0.5 rounded-sm bg-green-500/5 border border-green-500/10 text-green-400/70">
                          {tech}
                        </span>
                      ))}
                      {doc.entities.locations.slice(0, 2).map(loc => (
                        <span key={loc} className="text-[9px] px-1.5 py-0.5 rounded-sm bg-orange-500/5 border border-orange-500/10 text-orange-400/70">
                          {loc}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {results.length === 0 && (
          <div className="text-center py-16">
            <div className="text-4xl mb-4">⌕</div>
            <div className="text-sm text-text-muted font-mono">NO RESULTS FOUND</div>
            <div className="text-xs text-text-muted mt-1">Try adjusting your search criteria</div>
          </div>
        )}
      </div>
    </div>
  );
}
