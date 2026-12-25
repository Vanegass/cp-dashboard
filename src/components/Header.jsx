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
    <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-zinc-800/70">
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200">
          <Terminal className="h-4 w-4" />
        </div>
        <div>
          <h1 className="text-sm font-semibold tracking-tight text-zinc-100">
            CP Dashboard
          </h1>
          <p className="text-xs text-zinc-500">Codeforces Tracker</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <form onSubmit={handleSubmit} className="relative flex items-center">
          <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-zinc-500" />
          <input
            key={handle}
            type="text"
            name="handle"
            defaultValue={handle}
            placeholder="Cambiar handle..."
            aria-label="Handle de Codeforces"
            spellCheck={false}
            className="h-8 w-44 sm:w-48 rounded-lg bg-zinc-900/80 border border-zinc-800/90 pl-8 pr-3 text-xs font-mono text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600 focus:bg-zinc-900 transition-colors"
          />
        </form>

        <div className="flex items-center gap-2">
          {lastUpdated && !isLoading && (
            <span
              className="hidden md:inline-flex items-center gap-1.5 text-[11px] text-zinc-500 font-mono"
              title={new Date(lastUpdated).toLocaleString()}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  fromCache ? 'bg-zinc-600' : 'bg-emerald-500/80'
                }`}
              />
              {fromCache ? 'caché' : 'sync'} · {formatRelativeTime(lastUpdated)}
            </span>
          )}

          <button
            type="button"
            onClick={onSync}
            disabled={isLoading}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800/90 active:bg-zinc-800 border border-zinc-800 px-3 text-xs font-medium text-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            title="Sincronizar datos desde Codeforces (ignora caché)"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-zinc-400 ${isLoading ? 'animate-spin' : ''}`}
            />
            <span>Sync</span>
          </button>
        </div>
      </div>
    </header>
  );
}
