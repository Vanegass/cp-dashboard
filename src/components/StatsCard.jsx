import { CheckCircle2, Flame } from 'lucide-react';

export function StatsCard({ stats }) {
  const { uniqueSolvedCount, currentStreak, solvedToday, maxStreak, totalSubmissions } = stats;

  return (
    <section className="rounded-xl bg-grid-900/80 border border-tron-cyan/20 hover:border-tron-cyan/35 transition-colors p-5 flex flex-col justify-between backdrop-blur-sm">
      <div className="flex items-center justify-between mb-4">
        <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-grid-500">
          Estadísticas Rápidas
        </p>
        <span className="text-[11px] font-mono text-grid-500 tabular-nums">
          {totalSubmissions.toLocaleString()} envíos
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-1 items-end">
        {/* Unique Solved Problems */}
        <div className="rounded-lg bg-grid-950/80 border border-tron-cyan/15 p-4 flex flex-col justify-between h-full">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-grid-300">Resueltos</span>
            <CheckCircle2 className="h-4 w-4 text-tron-cyan drop-shadow-[0_0_6px_rgba(0,229,255,0.6)]" />
          </div>
          <div>
            <p className="text-3xl font-semibold font-mono tabular-nums text-tron-ice tracking-tight">
              {uniqueSolvedCount.toLocaleString()}
            </p>
            <p className="text-[11px] text-grid-500 mt-1">
              problemas únicos (AC)
            </p>
          </div>
        </div>

        {/* Current AC Streak (CLU Orange accent) */}
        <div className="rounded-lg bg-grid-950/80 border border-tron-cyan/15 p-4 flex flex-col justify-between h-full">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-grid-300">Racha actual</span>
            <Flame
              className={`h-4 w-4 ${
                currentStreak > 0
                  ? 'text-tron-orange drop-shadow-[0_0_7px_rgba(255,140,26,0.7)]'
                  : 'text-grid-700'
              }`}
            />
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <p className="text-3xl font-semibold font-mono tabular-nums text-tron-ice tracking-tight">
                {currentStreak}
              </p>
              <span className="text-xs text-grid-300">
                {currentStreak === 1 ? 'día' : 'días'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 mt-1">
              <span
                className={`text-[11px] ${
                  solvedToday ? 'text-tron-cyan' : 'text-grid-500'
                }`}
              >
                {solvedToday ? 'AC hoy' : 'Sin AC hoy'}
              </span>
              {maxStreak > 0 && (
                <span className="text-[11px] font-mono text-grid-500 tabular-nums">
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
