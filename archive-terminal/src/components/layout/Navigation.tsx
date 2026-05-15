'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getCategoryInfo } from '@/lib/data';
import { CATEGORY_STYLES } from '@/types';
import { encodeSlug } from '@/lib/slug';

export function Navigation() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(true);
  const categories = getCategoryInfo();

  const mainLinks = [
    { href: '/', label: 'HOME', icon: '◆' },
    { href: '/database/', label: 'DATABASE', icon: '◈' },
    { href: '/search/', label: 'SEARCH', icon: '⌕' },
    { href: '/timeline/', label: 'TIMELINE', icon: '◷' },
    { href: '/events/', label: 'EVENTS', icon: '◆' },
    { href: '/entities/', label: 'ENTITIES', icon: '◫' },
    { href: '/index/', label: 'INDEX', icon: '▣' },
  ];

  const decodedPathname = decodeURIComponent(pathname);

  return (
    <aside className={`${expanded ? 'w-56' : 'w-12'} transition-all duration-300 border-r border-border bg-surface/50 backdrop-blur-sm flex-shrink-0 relative z-10 overflow-hidden`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="absolute top-2 right-2 text-text-muted hover:text-cyan-400 text-xs z-20"
      >
        {expanded ? '◀' : '▶'}
      </button>

      <nav className="flex flex-col py-3 h-full overflow-y-auto">
        {/* Main Navigation */}
        <div className="px-3 mb-3">
          {!expanded && <div className="text-cyan-400 text-sm text-center mb-2">◆</div>}
          {expanded && (
            <div className="text-[10px] text-text-muted tracking-[0.2em] mb-2 px-2">
              NAVIGATION
            </div>
          )}
          {mainLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-2 px-2 py-1.5 text-xs transition-colors rounded-sm ${
                decodedPathname === link.href
                  ? 'bg-cyan-500/10 text-cyan-400 border-l-2 border-cyan-500'
                  : 'text-text-secondary hover:text-cyan-300 hover:bg-cyan-500/5'
              }`}
              title={expanded ? undefined : link.label}
            >
              <span className="text-cyan-500 text-xs">{link.icon}</span>
              {expanded && <span className="tracking-wider">{link.label}</span>}
            </Link>
          ))}
        </div>

        {/* Category Divider */}
        {expanded && (
          <div className="px-4 py-1">
            <div className="border-t border-border pt-2">
              <div className="text-[10px] text-text-muted tracking-[0.2em] mb-2 px-2">
                CLASSIFICATION
              </div>
            </div>
          </div>
        )}

        {/* Categories */}
        {categories.map(({ name, count }) => {
          const style = CATEGORY_STYLES[name];
          const active = decodedPathname === `/category/${encodeSlug(name)}/`;
          return (
            <Link
              key={name}
              href={`/category/${encodeSlug(name)}/`}
              className={`flex items-center gap-2 px-2 py-1 text-xs transition-colors rounded-sm ${
                active
                  ? 'bg-cyan-500/10 border-l-2 border-cyan-500'
                  : 'text-text-secondary hover:text-cyan-300 hover:bg-cyan-500/5'
              }`}
              title={expanded ? undefined : name}
            >
              <span style={{ color: style?.colors?.primary || '#94a3b8' }} className="text-xs">
                {style?.icon || '■'}
              </span>
              {expanded && (
                <>
                  <span className="flex-1 truncate tracking-wider">{name}</span>
                  <span className="text-[10px] text-text-muted">{count}</span>
                </>
              )}
            </Link>
          );
        })}

        {/* Footer */}
        {expanded && (
          <div className="mt-auto px-4 py-3 border-t border-border">
            <div className="text-[9px] text-text-muted tracking-wider">
              <div>ARCHIVE v3.7.1</div>
              <div>CLEARANCE: LV-4</div>
              <div className="text-cyan-500/50 mt-1">SECURE LINK</div>
            </div>
          </div>
        )}
      </nav>
    </aside>
  );
}
