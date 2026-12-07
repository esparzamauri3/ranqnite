import React from 'react';
import { Crown, Flame, Gem, Shield, Sparkles, Star, Swords, Trophy } from 'lucide-react';
import type { RanqniteRankTier } from '../../types';
import { getRankConfig, getRankForXp } from '../../utils/ranks';

const RANK_ICONS: Record<RanqniteRankTier, React.FC<{ className?: string; style?: React.CSSProperties }>> = {
  Bronze: Shield,
  Silver: Swords,
  Gold: Star,
  Platinum: Gem,
  Diamond: Sparkles,
  Elite: Flame,
  Champion: Trophy,
  Legend: Crown,
};

interface RankBadgeProps {
  tier: RanqniteRankTier;
  level?: number;
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

export const RankBadge: React.FC<RankBadgeProps> = ({
  tier,
  level,
  size = 'sm',
  showLabel = true,
}) => {
  const cfg = getRankConfig(tier);
  const Icon = RANK_ICONS[tier];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-mono font-semibold border ${
        size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-3 py-1 text-xs'
      }`}
      style={{
        color: cfg.color,
        backgroundColor: cfg.bgTint,
        borderColor: cfg.borderTint,
      }}
    >
      <Icon className={size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
      {showLabel && <span>{tier}</span>}
      {level !== undefined && <span className="opacity-80">Lv.{level}</span>}
    </span>
  );
};

interface RankProgressCardProps {
  xp: number;
  compact?: boolean;
}

export const RankProgressCard: React.FC<RankProgressCardProps> = ({ xp, compact = false }) => {
  const { current, next, progressPercent, xpToNext, level } = getRankForXp(xp);
  const Icon = RANK_ICONS[current.tier];

  return (
    <div className={`rq-card ${compact ? 'p-3.5' : 'p-5'}`}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl border"
            style={{
              backgroundColor: current.bgTint,
              borderColor: current.borderTint,
              boxShadow: current.glow,
            }}
          >
            <Icon className="h-5 w-5" style={{ color: current.color }} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-white">{current.tier}</span>
              <span className="text-xs font-mono text-[#9CA3B8]">Nivel {level}</span>
            </div>
            <p className="text-xs text-[#9CA3B8]">{xp.toLocaleString()} XP acumulados</p>
          </div>
        </div>
        {next && (
          <div className="text-right">
            <span className="text-[11px] uppercase tracking-wider text-[#7B839B]">Siguiente</span>
            <p className="text-xs font-semibold" style={{ color: next.color }}>
              {next.tier}
            </p>
          </div>
        )}
      </div>

      <div className="mt-3.5">
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#1C202B]">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progressPercent}%`,
              background: `linear-gradient(90deg, ${current.color}, #B8FF2E)`,
            }}
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#8E96AD]">
          <span>{progressPercent}%</span>
          <span>{next ? `Faltan ${xpToNext.toLocaleString()} XP` : 'Rango máximo alcanzado'}</span>
        </div>
      </div>
    </div>
  );
};
