import { useState } from 'react';
import { ChevronDown, ChevronUp, Tag } from 'lucide-react';

const DEFAULT_VISIBLE = 12;

export function TagsCard({ tagDistribution = [] }) {
  const [expanded, setExpanded] = useState(false);

  const maxCount = tagDistribution[0]?.count || 1;
  const hasMore = tagDistribution.length > DEFAULT_VISIBLE;
  const visibleTags = expanded
    ? tagDistribution
    : tagDistribution.slice(0, DEFAULT_VISIBLE);

  return (
    <section className="rounded-xl bg-grid-900/80 border border-tron-cyan/20 hover:border-tron-cyan/35 transition-colors p-5 backdrop-blur-sm">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-grid-500">
            Problemas por Tag
          </p>
          <p className="text-xs text-grid-300 mt-0.5">
            {tagDistribution.length}{' '}
            {tagDistribution.length === 1 ? 'categoría' : 'categorías'} · un problema puede pertenecer a varios tags
          </p>
        </div>

        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-lg bg-grid-950/80 hover:bg-tron-cyan/10 hover:border-tron-cyan/50 border border-tron-cyan/25 px-2.5 py-1.5 text-[11px] font-mono text-tron-cyan transition-colors cursor-pointer shrink-0"
          >
            {expanded ? (
              <>
                <span>Mostrar menos</span>
                <ChevronUp className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                <span>Ver todas ({tagDistribution.length})</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        )}
      </div>

      {tagDistribution.length === 0 ? (
        <div className="flex items-center justify-center gap-2 py-8 rounded-lg border border-dashed border-tron-cyan/20 bg-grid-950/50 text-xs text-grid-500">
          <Tag className="h-3.5 w-3.5" />
          <span>No hay problemas resueltos con tags aún.</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3">
          {visibleTags.map(({ tag, count }) => {
            const widthPct = Math.max(4, Math.round((count / maxCount) * 100));
            return (
              <div key={tag} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="text-tron-ice/90 truncate" title={tag}>
                    {tag}
                  </span>
                  <span className="font-mono tabular-nums text-tron-cyan/90 shrink-0">
                    {count}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-grid-950 border border-grid-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-tron-cyan/60 to-tron-cyan shadow-[0_0_8px_rgba(0,229,255,0.5)] transition-all duration-300"
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
