import { useState } from 'react';
import { ChevronDown, ChevronUp, Tag } from 'lucide-react';
import { getRankStyle } from '../services/codeforces';

const DEFAULT_VISIBLE = 12;

export function TagsCard({ tagDistribution = [], rank }) {
  const [expanded, setExpanded] = useState(false);
  const rankStyle = getRankStyle(rank);

  const maxCount = tagDistribution[0]?.count || 1;
  const hasMore = tagDistribution.length > DEFAULT_VISIBLE;
  const visibleTags = expanded
    ? tagDistribution
    : tagDistribution.slice(0, DEFAULT_VISIBLE);

  return (
    <section className="rounded-2xl bg-zinc-900/60 border border-zinc-800/80 p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            Problemas por Tag
          </p>
          <p className="text-xs text-zinc-400 mt-0.5">
            {tagDistribution.length}{' '}
            {tagDistribution.length === 1 ? 'categoría' : 'categorías'} · un problema puede pertenecer a varios tags
          </p>
        </div>

        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-lg bg-zinc-950/70 hover:bg-zinc-800/80 border border-zinc-800 px-2.5 py-1.5 text-[11px] font-medium text-zinc-300 transition-colors cursor-pointer shrink-0"
          >
            {expanded ? (
              <>
                <span>Mostrar menos</span>
                <ChevronUp className="h-3.5 w-3.5 text-zinc-400" />
              </>
            ) : (
              <>
                <span>Ver todas ({tagDistribution.length})</span>
                <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
              </>
            )}
          </button>
        )}
      </div>

      {tagDistribution.length === 0 ? (
        <div className="flex items-center justify-center gap-2 py-8 rounded-xl border border-dashed border-zinc-800/80 bg-zinc-950/30 text-xs text-zinc-500">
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
                  <span className="text-zinc-300 truncate" title={tag}>
                    {tag}
                  </span>
                  <span className="font-mono tabular-nums text-zinc-400 shrink-0">
                    {count}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-zinc-800/80 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${widthPct}%`,
                      backgroundColor: rankStyle.color,
                      opacity: 0.78,
                    }}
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
