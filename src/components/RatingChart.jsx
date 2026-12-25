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
import { getRatingColor } from '../services/codeforces';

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
      ? 'text-tron-cyan'
      : item.delta < 0
      ? 'text-tron-orange'
      : 'text-grid-300';

  return (
    <div className="rounded-lg bg-grid-950/95 border border-tron-cyan/35 px-3.5 py-2.5 shadow-[0_0_20px_rgba(0,229,255,0.12)] max-w-[260px]">
      <p className="text-xs font-medium text-tron-ice leading-snug mb-1">
        {item.contestName}
      </p>
      <p className="text-[11px] text-grid-500 mb-2">{formatFullDate(item.timestamp)}</p>
      <div className="flex items-center justify-between gap-4 text-xs font-mono tabular-nums">
        <span className="text-grid-300">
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
      <p className="text-[11px] text-grid-500 font-mono mt-1">
        Rank #{item.rank}
      </p>
    </div>
  );
}

export function RatingChart({ ratingHistory }) {
  const latest = ratingHistory[ratingHistory.length - 1];

  return (
    <section className="rounded-xl bg-grid-900/80 border border-tron-cyan/20 hover:border-tron-cyan/35 transition-colors p-5 flex flex-col backdrop-blur-sm">
      <div className="flex items-center justify-between gap-2 mb-5">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-grid-500">
            Historial de Rating
          </p>
          <p className="text-xs text-grid-300 mt-0.5">
            {ratingHistory.length}{' '}
            {ratingHistory.length === 1 ? 'concurso' : 'concursos'}
          </p>
        </div>

        {latest && (
          <div className="inline-flex items-center gap-1.5 rounded-md bg-grid-950/80 border border-tron-cyan/20 px-2.5 py-1 text-xs font-mono tabular-nums">
            <TrendingUp className="h-3.5 w-3.5 text-grid-500" />
            <span
              className={
                latest.delta > 0
                  ? 'text-tron-cyan'
                  : latest.delta < 0
                  ? 'text-tron-orange'
                  : 'text-grid-300'
              }
            >
              {latest.delta > 0 ? `+${latest.delta}` : latest.delta}
            </span>
            <span className="text-grid-500 text-[11px]">último</span>
          </div>
        )}
      </div>

      {ratingHistory.length === 0 ? (
        <div className="flex-1 min-h-[240px] flex items-center justify-center rounded-lg border border-dashed border-tron-cyan/20 bg-grid-950/50">
          <p className="text-xs text-grid-500">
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
                stroke="#112638"
                vertical={false}
              />
              <XAxis
                dataKey="timestamp"
                tickFormatter={formatShortDate}
                stroke="#183a54"
                tick={{ fill: '#557a91', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                minTickGap={36}
              />
              <YAxis
                domain={['dataMin - 100', 'dataMax + 100']}
                stroke="#183a54"
                tick={{ fill: '#557a91', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                content={<RatingTooltip />}
                cursor={{ stroke: '#00e5ff', strokeOpacity: 0.35, strokeDasharray: '3 3' }}
              />
              <Line
                type="monotone"
                dataKey="newRating"
                stroke="#00e5ff"
                strokeWidth={2}
                dot={
                  ratingHistory.length <= 30
                    ? { r: 3, fill: '#03070b', stroke: '#00e5ff', strokeWidth: 2 }
                    : false
                }
                activeDot={{ r: 5, fill: '#00e5ff', stroke: '#03070b', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
