import type { RanqniteRankTier } from '../types';

export interface RankConfig {
  tier: RanqniteRankTier;
  minXp: number;
  color: string;
  bgTint: string;
  borderTint: string;
  glow: string;
  badgeText: string;
}

export const RANQNITE_RANKS: RankConfig[] = [
  {
    tier: 'Bronze',
    minXp: 0,
    color: '#CD7F32',
    bgTint: 'rgba(205, 127, 50, 0.14)',
    borderTint: 'rgba(205, 127, 50, 0.35)',
    glow: '0 0 18px rgba(205, 127, 50, 0.25)',
    badgeText: 'BRZ',
  },
  {
    tier: 'Silver',
    minXp: 500,
    color: '#C0C9D6',
    bgTint: 'rgba(192, 201, 214, 0.14)',
    borderTint: 'rgba(192, 201, 214, 0.35)',
    glow: '0 0 18px rgba(192, 201, 214, 0.22)',
    badgeText: 'SLV',
  },
  {
    tier: 'Gold',
    minXp: 1500,
    color: '#F5C451',
    bgTint: 'rgba(245, 196, 81, 0.14)',
    borderTint: 'rgba(245, 196, 81, 0.38)',
    glow: '0 0 18px rgba(245, 196, 81, 0.25)',
    badgeText: 'GLD',
  },
  {
    tier: 'Platinum',
    minXp: 3200,
    color: '#38BDF8',
    bgTint: 'rgba(56, 189, 248, 0.14)',
    borderTint: 'rgba(56, 189, 248, 0.38)',
    glow: '0 0 18px rgba(56, 189, 248, 0.25)',
    badgeText: 'PLT',
  },
  {
    tier: 'Diamond',
    minXp: 6000,
    color: '#60A5FA',
    bgTint: 'rgba(96, 165, 250, 0.15)',
    borderTint: 'rgba(96, 165, 250, 0.42)',
    glow: '0 0 20px rgba(96, 165, 250, 0.3)',
    badgeText: 'DMD',
  },
  {
    tier: 'Elite',
    minXp: 10000,
    color: '#7C5CFF',
    bgTint: 'rgba(124, 92, 255, 0.16)',
    borderTint: 'rgba(124, 92, 255, 0.45)',
    glow: '0 0 22px rgba(124, 92, 255, 0.35)',
    badgeText: 'ELT',
  },
  {
    tier: 'Champion',
    minXp: 16000,
    color: '#F43F5E',
    bgTint: 'rgba(244, 63, 94, 0.16)',
    borderTint: 'rgba(244, 63, 94, 0.45)',
    glow: '0 0 24px rgba(244, 63, 94, 0.35)',
    badgeText: 'CMP',
  },
  {
    tier: 'Legend',
    minXp: 25000,
    color: '#B8FF2E',
    bgTint: 'rgba(184, 255, 46, 0.16)',
    borderTint: 'rgba(184, 255, 46, 0.5)',
    glow: '0 0 26px rgba(184, 255, 46, 0.38)',
    badgeText: 'LGD',
  },
];

export function getRankForXp(xp: number): {
  current: RankConfig;
  next: RankConfig | null;
  progressPercent: number;
  xpToNext: number;
  level: number;
} {
  let current = RANQNITE_RANKS[0];
  let next: RankConfig | null = RANQNITE_RANKS[1];

  for (let i = 0; i < RANQNITE_RANKS.length; i++) {
    if (xp >= RANQNITE_RANKS[i].minXp) {
      current = RANQNITE_RANKS[i];
      next = RANQNITE_RANKS[i + 1] ?? null;
    }
  }

  const level = Math.max(1, Math.floor(xp / 250) + 1);

  if (!next) {
    return { current, next: null, progressPercent: 100, xpToNext: 0, level };
  }

  const span = next.minXp - current.minXp;
  const gained = xp - current.minXp;
  const progressPercent = Math.min(100, Math.max(0, Math.round((gained / span) * 100)));
  const xpToNext = Math.max(0, next.minXp - xp);

  return { current, next, progressPercent, xpToNext, level };
}

export function getRankConfig(tier: RanqniteRankTier): RankConfig {
  return RANQNITE_RANKS.find((r) => r.tier === tier) ?? RANQNITE_RANKS[0];
}
