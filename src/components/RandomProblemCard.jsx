import { useMemo, useState } from 'react';
import { ExternalLink, Loader2, Shuffle } from 'lucide-react';
import {
  COMMON_TAGS,
  RATING_OPTIONS,
  fetchProblemset,
  getRatingColor,
  pickRandomUnsolvedProblem,
} from '../services/codeforces';

function suggestRatingRange(userRating) {
  if (!userRating) return { min: 800, max: 1200 };
  const base = Math.max(800, Math.floor(userRating / 100) * 100);
  return {
    min: base,
    max: Math.min(3500, base + 200),
  };
}

export function RandomProblemCard({ solvedProblemKeys, userRating }) {
  const initialRange = useMemo(() => suggestRatingRange(userRating), [userRating]);
  const [minRating, setMinRating] = useState(initialRange.min);
  const [maxRating, setMaxRating] = useState(initialRange.max);
  const [tag, setTag] = useState('all');

  const [isPicking, setIsPicking] = useState(false);
  const [picked, setPicked] = useState(null);
  const [matchCount, setMatchCount] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const solvedSet = useMemo(() => new Set(solvedProblemKeys), [solvedProblemKeys]);

  const handlePickRandom = async () => {
    setIsPicking(true);
    setErrorMsg('');

    try {
      const problems = await fetchProblemset();
      const { problem, matchCount: count } = pickRandomUnsolvedProblem(
        problems,
        solvedSet,
        { minRating, maxRating, tag }
      );

      setMatchCount(count);

      if (!problem) {
        setPicked(null);
        setErrorMsg(
          'No se encontraron problemas sin resolver con esos filtros. Prueba ampliar el rango de rating o cambiar el tag.'
        );
        return;
      }

      setPicked(problem);
      window.open(problem.url, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setErrorMsg(
        err?.message || 'No se pudo cargar el problemset de Codeforces.'
      );
    } finally {
      setIsPicking(false);
    }
  };

  return (
    <section className="rounded-2xl bg-zinc-900/60 border border-zinc-800/80 p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            Problema Aleatorio
          </p>
          <p className="text-xs text-zinc-400 mt-1">
            Filtra problemas de Codeforces que aún no has resuelto y ábrelo directo para practicar.
          </p>
        </div>

        <div className="flex flex-wrap items-end gap-2.5">
          {/* Min Rating */}
          <label className="flex flex-col gap-1">
            <span className="text-[11px] text-zinc-500">Rating mín</span>
            <select
              value={minRating}
              onChange={(e) => {
                const val = Number(e.target.value);
                setMinRating(val);
                if (val > maxRating) setMaxRating(val);
              }}
              className="h-9 rounded-lg bg-zinc-950/90 border border-zinc-800 px-2.5 text-xs font-mono text-zinc-200 focus:outline-none focus:border-zinc-600 cursor-pointer"
            >
              {RATING_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>

          {/* Max Rating */}
          <label className="flex flex-col gap-1">
            <span className="text-[11px] text-zinc-500">Rating máx</span>
            <select
              value={maxRating}
              onChange={(e) => {
                const val = Number(e.target.value);
                setMaxRating(val);
                if (val < minRating) setMinRating(val);
              }}
              className="h-9 rounded-lg bg-zinc-950/90 border border-zinc-800 px-2.5 text-xs font-mono text-zinc-200 focus:outline-none focus:border-zinc-600 cursor-pointer"
            >
              {RATING_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>

          {/* Tag Filter */}
          <label className="flex flex-col gap-1">
            <span className="text-[11px] text-zinc-500">Tag</span>
            <select
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              className="h-9 min-w-[160px] rounded-lg bg-zinc-950/90 border border-zinc-800 px-2.5 text-xs text-zinc-200 focus:outline-none focus:border-zinc-600 cursor-pointer"
            >
              <option value="all">Cualquier tag</option>
              {COMMON_TAGS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>

          {/* Action Button */}
          <button
            type="button"
            onClick={handlePickRandom}
            disabled={isPicking}
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-zinc-100 hover:bg-white active:bg-zinc-200 text-zinc-950 px-4 text-xs font-semibold transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {isPicking ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Shuffle className="h-3.5 w-3.5" />
            )}
            <span>{isPicking ? 'Buscando...' : 'Abrir aleatorio'}</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <p className="mt-4 rounded-xl bg-rose-500/10 border border-rose-500/20 px-3.5 py-2.5 text-xs text-rose-300">
          {errorMsg}
        </p>
      )}

      {picked && (
        <div className="mt-4 rounded-xl bg-zinc-950/70 border border-zinc-800/80 px-4 py-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono text-zinc-500">
                {picked.contestId}
                {picked.index}
              </span>
              <a
                href={picked.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-zinc-100 hover:underline truncate"
              >
                {picked.name}
              </a>
              <span
                className="rounded-md px-1.5 py-0.5 text-[11px] font-mono font-medium"
                style={{
                  color: getRatingColor(picked.rating),
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                {picked.rating}
              </span>
            </div>
            {picked.tags.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {picked.tags.slice(0, 5).map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-zinc-900 border border-zinc-800/80 px-2 py-0.5 text-[10px] text-zinc-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {typeof matchCount === 'number' && (
              <span className="text-[11px] font-mono text-zinc-500 tabular-nums">
                {matchCount.toLocaleString()} disponibles
              </span>
            )}
            <a
              href={picked.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors"
            >
              <span>Abrir en CF</span>
              <ExternalLink className="h-3 w-3 text-zinc-400" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
