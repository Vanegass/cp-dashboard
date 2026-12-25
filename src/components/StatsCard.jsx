import { CheckCircle2, Flame } from 'lucide-react';

export function StatsCard({ stats }) {
  const { uniqueSolvedCount, currentStreak, solvedToday, maxStreak, totalSubmissions } = stats;

  return (
    <section className="rounded-2xl bg-zinc-900/60 border border-zinc-800/80 p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
          Estadísticas Rápidas
        </p>
        <span className="text-[11px] font-mono text-zinc-600 tabular-nums">
          {totalSubmissions.toLocaleString()} envíos
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-1 items-end">
        {/* Unique Solved Problems */}
        <div className="rounded-xl bg-zinc-950/60 border border-zinc-800/60 p-4 flex flex-col justify-between h-full">
          <div className="flex items-center justify-between text-zinc-400 mb-3">
            <span className="text-xs text-zinc-400">Resueltos</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-400/90" />
          </div>
          <div>
            <p className="text-3xl font-semibold font-mono tabular-nums text-zinc-100 tracking-tight">
              {uniqueSolvedCount.toLocaleString()}
            </p>
            <p className="text-[11px] text-zinc-500 mt-1">
              problemas únicos (AC)
            </p>
          </div>
        </div>

        {/* Current AC Streak */}
        <div className="rounded-xl bg-zinc-950/60 border border-zinc-800/60 p-4 flex flex-col justify-between h-full">
          <div className="flex items-center justify-between text-zinc-400 mb-3">
            <span className="text-xs text-zinc-400">Racha actual</span>
            <Flame
              className={`h-4 w-4 ${
                currentStreak > 0 ? 'text-amber-400' : 'text-zinc-600'
              }`}
            />
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <p className="text-3xl font-semibold font-mono tabular-nums text-zinc-100 tracking-tight">
                {currentStreak}
              </p>
              <span className="text-xs text-zinc-500">
                {currentStreak === 1 ? 'día' : 'días'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 mt-1">
              <span
                className={`text-[11px] ${
                  solvedToday ? 'text-emerald-400/90' : 'text-zinc-500'
                }`}
              >
                {solvedToday ? 'AC hoy' : 'Sin AC hoy'}
              </span>
              {maxStreak > 0 && (
                <span className="text-[11px] font-mono text-zinc-600 tabular-nums">
                  máx {maxStreak}d
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
