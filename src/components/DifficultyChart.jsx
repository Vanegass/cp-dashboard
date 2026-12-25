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
    <div className="rounded-lg bg-grid-950/95 border border-tron-cyan/35 px-3 py-2 shadow-[0_0_20px_rgba(0,229,255,0.12)]">
      <div className="flex items-center gap-2 text-xs font-mono">
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: item.color }}
        />
        <span className="text-grid-300">Rating {item.rating}</span>
      </div>
      <p className="mt-1 text-sm font-semibold font-mono tabular-nums text-tron-ice">
        {item.count} {item.count === 1 ? 'problema' : 'problemas'}
      </p>
    </div>
  );
}

export function DifficultyChart({ ratingDistribution }) {
  const totalRated = ratingDistribution.reduce((acc, item) => acc + item.count, 0);

  return (
    <section className="rounded-xl bg-grid-900/80 border border-tron-cyan/20 hover:border-tron-cyan/35 transition-colors p-5 flex flex-col backdrop-blur-sm">
      <div className="flex items-center justify-between gap-2 mb-5">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-grid-500">
            Problemas por Rating
          </p>
          <p className="text-xs text-grid-300 mt-0.5">
            Distribución de {totalRated.toLocaleString()} problemas con rating
          </p>
        </div>
      </div>

      {ratingDistribution.length === 0 ? (
        <div className="flex-1 min-h-[240px] flex items-center justify-center rounded-lg border border-dashed border-tron-cyan/20 bg-grid-950/50">
          <p className="text-xs text-grid-500">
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
                stroke="#112638"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                stroke="#183a54"
                tick={{ fill: '#557a91', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                allowDecimals={false}
                stroke="#183a54"
                tick={{ fill: '#557a91', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                content={<DifficultyTooltip />}
                cursor={{ fill: 'rgba(0, 229, 255, 0.06)' }}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]} maxBarSize={36}>
                {ratingDistribution.map((entry) => (
                  <Cell key={entry.rating} fill={entry.color} fillOpacity={0.9} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
