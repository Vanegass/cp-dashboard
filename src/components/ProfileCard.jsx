import { ArrowUpRight, Trophy } from 'lucide-react';
import { getRankStyle } from '../services/codeforces';

export function ProfileCard({ user }) {
  const rankStyle = getRankStyle(user.rank);
  const maxRankStyle = getRankStyle(user.maxRank);

  return (
    <section className="relative overflow-hidden rounded-2xl bg-zinc-900/60 border border-zinc-800/80 p-5 flex flex-col justify-between">
      {/* Subtle top accent bar matching Codeforces rank color */}
      <div
        className="absolute inset-x-0 top-0 h-[2px] opacity-80"
        style={{ backgroundColor: rankStyle.color }}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 mb-1.5">
            Perfil
          </p>
          <a
            href={`https://codeforces.com/profile/${encodeURIComponent(user.handle)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-xl font-semibold tracking-tight transition-opacity hover:opacity-85"
            style={{ color: rankStyle.color }}
          >
            <span className="truncate">{user.handle}</span>
            <ArrowUpRight className="h-4 w-4 opacity-50 group-hover:opacity-100 transition-opacity shrink-0" />
          </a>
        </div>

        <span
          className="shrink-0 inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize"
          style={{
            color: rankStyle.color,
            backgroundColor: rankStyle.bg,
            border: `1px solid ${rankStyle.border}`,
          }}
        >
          {rankStyle.label}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800/70">
        <div>
          <p className="text-[11px] text-zinc-500 mb-1">Rating actual</p>
          <p
            className="text-2xl font-semibold font-mono tabular-nums tracking-tight"
            style={{ color: user.rating ? rankStyle.color : '#71717a' }}
          >
            {user.rating ?? '—'}
          </p>
        </div>

        <div>
          <p className="text-[11px] text-zinc-500 mb-1 flex items-center gap-1">
            <Trophy className="h-3 w-3 text-zinc-500" />
            Max Rating
          </p>
          <div className="flex items-baseline gap-2">
            <p
              className="text-2xl font-semibold font-mono tabular-nums tracking-tight"
              style={{ color: user.maxRating ? maxRankStyle.color : '#71717a' }}
            >
              {user.maxRating ?? '—'}
            </p>
          </div>
          {user.maxRank && user.maxRank !== 'unrated' && (
            <p className="text-[11px] text-zinc-500 capitalize mt-0.5 truncate">
              {maxRankStyle.label}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
