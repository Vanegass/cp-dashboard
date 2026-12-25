import { useState, useEffect } from 'react';
import { RefreshCw, Search, Terminal } from 'lucide-react';
import { formatRelativeTime } from '../services/codeforces';

export function Header({
  handle,
  onHandleChange,
  onSync,
  isLoading,
  lastUpdated,
  fromCache,
}) {
  const [, setTick] = useState(0);

  // Refresh relative timestamp every 30s
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 30000);
    return () => clearInterval(id);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const trimmed = String(formData.get('handle') || '').trim();
    if (trimmed && trimmed.toLowerCase() !== handle.toLowerCase()) {
      onHandleChange(trimmed);
    }
  };

  return (
    <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-tron-cyan/20">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-grid-900 border border-tron-cyan/40 text-tron-cyan shadow-[0_0_14px_rgba(0,229,255,0.2)]">
          <Terminal className="h-4 w-4" />
        </div>
        <div>
          <h1 className="text-sm font-semibold tracking-[0.12em] uppercase text-tron-ice">
            CP Dashboard
          </h1>
          <p className="text-[11px] font-mono tracking-wider text-grid-500">
            CODEFORCES // GRID
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <form onSubmit={handleSubmit} className="relative flex items-center">
          <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-grid-500" />
          <input
            key={handle}
            type="text"
            name="handle"
            defaultValue={handle}
            placeholder="Cambiar handle..."
            aria-label="Handle de Codeforces"
            spellCheck={false}
            className="h-8 w-44 sm:w-48 rounded-lg bg-grid-900/90 border border-tron-cyan/25 pl-8 pr-3 text-xs font-mono text-tron-ice placeholder:text-grid-500 focus:outline-none focus:border-tron-cyan/75 focus:shadow-[0_0_12px_rgba(0,229,255,0.2)] transition-all"
          />
        </form>

        <div className="flex items-center gap-2">
          {lastUpdated && !isLoading && (
            <span
              className="hidden md:inline-flex items-center gap-1.5 text-[11px] text-grid-500 font-mono"
              title={new Date(lastUpdated).toLocaleString()}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  fromCache
                    ? 'bg-grid-500'
                    : 'bg-tron-cyan shadow-[0_0_8px_rgba(0,229,255,0.9)]'
                }`}
              />
              {fromCache ? 'caché' : 'sync'} · {formatRelativeTime(lastUpdated)}
            </span>
          )}

          <button
            type="button"
            onClick={onSync}
            disabled={isLoading}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-grid-900/90 hover:bg-tron-cyan/10 hover:border-tron-cyan/60 active:bg-tron-cyan/15 border border-tron-cyan/30 px-3 text-xs font-mono uppercase tracking-wider text-tron-cyan transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            title="Sincronizar datos desde Codeforces (ignora caché)"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`}
            />
            <span>Sync</span>
          </button>
        </div>
      </div>
    </header>
  );
}
