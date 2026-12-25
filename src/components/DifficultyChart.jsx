import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

function DifficultyTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;

  return (
    <div className="rounded-xl bg-zinc-950/95 border border-zinc-800 px-3 py-2 shadow-xl">
      <div className="flex items-center gap-2 text-xs font-mono">
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: item.color }}
        />
        <span className="text-zinc-300">Rating {item.rating}</span>
      </div>
      <p className="mt-1 text-sm font-semibold font-mono tabular-nums text-zinc-100">
        {item.count} {item.count === 1 ? 'problema' : 'problemas'}
      </p>
    </div>
  );
}

export function DifficultyChart({ ratingDistribution }) {
  const totalRated = ratingDistribution.reduce((acc, item) => acc + item.count, 0);

  return (
    <section className="rounded-2xl bg-zinc-900/60 border border-zinc-800/80 p-5 flex flex-col">
      <div className="flex items-center justify-between gap-2 mb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            Problemas por Rating
          </p>
          <p className="text-xs text-zinc-400 mt-0.5">
            Distribución de {totalRated.toLocaleString()} problemas con rating
          </p>
        </div>
      </div>

      {ratingDistribution.length === 0 ? (
        <div className="flex-1 min-h-[240px] flex items-center justify-center rounded-xl border border-dashed border-zinc-800/80 bg-zinc-950/30">
          <p className="text-xs text-zinc-500">
            No hay problemas resueltos con rating asignado.
          </p>
        </div>
      ) : (
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={ratingDistribution}
              margin={{ top: 8, right: 6, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#27272a"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                stroke="#52525b"
                tick={{ fill: '#71717a', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                allowDecimals={false}
                stroke="#52525b"
                tick={{ fill: '#71717a', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                content={<DifficultyTooltip />}
                cursor={{ fill: 'rgba(255, 255, 255, 0.04)' }}
              />
              <Bar dataKey="count" radius={[5, 5, 0, 0]} maxBarSize={36}>
                {ratingDistribution.map((entry) => (
                  <Cell key={entry.rating} fill={entry.color} fillOpacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
