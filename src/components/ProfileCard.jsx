import { ArrowUpRight, Trophy } from 'lucide-react';
import { getRankStyle } from '../services/codeforces';

export function ProfileCard({ user }) {
  const rankStyle = getRankStyle(user.rank);
  const maxRankStyle = getRankStyle(user.maxRank);

  return (
    <section className="relative overflow-hidden rounded-xl bg-grid-900/80 border border-tron-cyan/20 hover:border-tron-cyan/35 transition-colors p-5 flex flex-col justify-between backdrop-blur-sm">
      {/* Glowing top accent line matching Codeforces rank color */}
      <div
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{
          backgroundColor: rankStyle.color,
          boxShadow: `0 0 12px ${rankStyle.color}`,
        }}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-grid-500 mb-1.5">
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
            <ArrowUpRight className="h-4 w-4 opacity-60 group-hover:opacity-100 transition-opacity shrink-0" />
          </a>
        </div>

        <span
          className="shrink-0 inline-flex items-center rounded-md px-2.5 py-0.5 text-[11px] font-mono capitalize"
          style={{
            color: rankStyle.color,
            backgroundColor: rankStyle.bg,
            border: `1px solid ${rankStyle.border}`,
          }}
        >
          {rankStyle.label}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 pt-4 border-t border-tron-cyan/15">
        <div>
          <p className="text-[11px] text-grid-500 mb-1">Rating actual</p>
          <p
            className="text-2xl font-semibold font-mono tabular-nums tracking-tight"
            style={{ color: user.rating ? rankStyle.color : '#557a91' }}
          >
            {user.rating ?? '—'}
          </p>
        </div>

        <div>
          <p className="text-[11px] text-grid-500 mb-1 flex items-center gap-1">
            <Trophy className="h-3 w-3 text-tron-orange" />
            Max Rating
          </p>
          <div className="flex items-baseline gap-2">
            <p
              className="text-2xl font-semibold font-mono tabular-nums tracking-tight"
              style={{ color: user.maxRating ? maxRankStyle.color : '#557a91' }}
            >
              {user.maxRating ?? '—'}
            </p>
          </div>
          {user.maxRank && user.maxRank !== 'unrated' && (
            <p className="text-[11px] text-grid-300/80 capitalize mt-0.5 truncate">
              {maxRankStyle.label}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
