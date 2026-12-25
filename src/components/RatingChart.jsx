import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { TrendingUp } from 'lucide-react';
import { getRankStyle, getRatingColor } from '../services/codeforces';

function formatShortDate(timestamp) {
  return new Date(timestamp).toLocaleDateString('es-ES', {
    month: 'short',
    year: '2-digit',
  });
}

function formatFullDate(timestamp) {
  return new Date(timestamp).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function RatingTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;
  const deltaSign = item.delta > 0 ? '+' : '';
  const deltaColor =
    item.delta > 0
      ? 'text-emerald-400'
      : item.delta < 0
      ? 'text-rose-400'
      : 'text-zinc-400';

  return (
    <div className="rounded-xl bg-zinc-950/95 border border-zinc-800 px-3.5 py-2.5 shadow-xl max-w-[260px]">
      <p className="text-xs font-medium text-zinc-100 leading-snug mb-1">
        {item.contestName}
      </p>
      <p className="text-[11px] text-zinc-500 mb-2">{formatFullDate(item.timestamp)}</p>
      <div className="flex items-center justify-between gap-4 text-xs font-mono tabular-nums">
        <span className="text-zinc-400">
          Rating:{' '}
          <strong style={{ color: getRatingColor(item.newRating) }}>
            {item.newRating}
          </strong>
        </span>
        <span className={deltaColor}>
          {deltaSign}
          {item.delta}
        </span>
      </div>
      <p className="text-[11px] text-zinc-500 font-mono mt-1">
        Rank #{item.rank}
      </p>
    </div>
  );
}

export function RatingChart({ ratingHistory, rank }) {
  const rankStyle = getRankStyle(rank);
  const latest = ratingHistory[ratingHistory.length - 1];

  return (
    <section className="rounded-2xl bg-zinc-900/60 border border-zinc-800/80 p-5 flex flex-col">
      <div className="flex items-center justify-between gap-2 mb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            Historial de Rating
          </p>
          <p className="text-xs text-zinc-400 mt-0.5">
            {ratingHistory.length}{' '}
            {ratingHistory.length === 1 ? 'concurso' : 'concursos'}
          </p>
        </div>

        {latest && (
          <div className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950/70 border border-zinc-800/80 px-2.5 py-1 text-xs font-mono tabular-nums">
            <TrendingUp className="h-3.5 w-3.5 text-zinc-500" />
            <span
              className={
                latest.delta > 0
                  ? 'text-emerald-400'
                  : latest.delta < 0
                  ? 'text-rose-400'
                  : 'text-zinc-400'
              }
            >
              {latest.delta > 0 ? `+${latest.delta}` : latest.delta}
            </span>
            <span className="text-zinc-500 text-[11px]">último</span>
          </div>
        )}
      </div>

      {ratingHistory.length === 0 ? (
        <div className="flex-1 min-h-[240px] flex items-center justify-center rounded-xl border border-dashed border-zinc-800/80 bg-zinc-950/30">
          <p className="text-xs text-zinc-500">
            Sin concursos oficiales registrados aún.
          </p>
        </div>
      ) : (
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={ratingHistory}
              margin={{ top: 8, right: 10, left: -18, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#27272a"
                vertical={false}
              />
              <XAxis
                dataKey="timestamp"
                tickFormatter={formatShortDate}
                stroke="#52525b"
                tick={{ fill: '#71717a', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                minTickGap={36}
              />
              <YAxis
                domain={['dataMin - 100', 'dataMax + 100']}
                stroke="#52525b"
                tick={{ fill: '#71717a', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                content={<RatingTooltip />}
                cursor={{ stroke: '#3f3f46', strokeDasharray: '3 3' }}
              />
              <Line
                type="monotone"
                dataKey="newRating"
                stroke={rankStyle.color}
                strokeWidth={2}
                dot={ratingHistory.length <= 30 ? { r: 3, fill: '#09090b', stroke: rankStyle.color, strokeWidth: 2 } : false}
                activeDot={{ r: 5, fill: rankStyle.color, stroke: '#09090b', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
