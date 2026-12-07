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
    color: '#71717A',
    bgTint: 'rgba(113, 113, 122, 0.14)',
    borderTint: 'rgba(113, 113, 122, 0.35)',
    glow: '0 0 14px rgba(113, 113, 122, 0.18)',
    badgeText: 'BRZ',
  },
  {
    tier: 'Silver',
    minXp: 500,
    color: '#A1A1AA',
    bgTint: 'rgba(161, 161, 170, 0.14)',
    borderTint: 'rgba(161, 161, 170, 0.35)',
    glow: '0 0 16px rgba(161, 161, 170, 0.2)',
    badgeText: 'SLV',
  },
  {
    tier: 'Gold',
    minXp: 1500,
    color: '#D4D4D8',
    bgTint: 'rgba(212, 212, 216, 0.14)',
    borderTint: 'rgba(212, 212, 216, 0.38)',
    glow: '0 0 18px rgba(212, 212, 216, 0.22)',
    badgeText: 'GLD',
  },
  {
    tier: 'Platinum',
    minXp: 3200,
    color: '#E4E4E7',
    bgTint: 'rgba(228, 228, 231, 0.15)',
    borderTint: 'rgba(228, 228, 231, 0.42)',
    glow: '0 0 20px rgba(228, 228, 231, 0.25)',
    badgeText: 'PLT',
  },
  {
    tier: 'Diamond',
    minXp: 6000,
    color: '#F4F4F5',
    bgTint: 'rgba(244, 244, 245, 0.16)',
    borderTint: 'rgba(244, 244, 245, 0.45)',
    glow: '0 0 22px rgba(244, 244, 245, 0.28)',
    badgeText: 'DMD',
  },
  {
    tier: 'Elite',
    minXp: 10000,
    color: '#FFFFFF',
    bgTint: 'rgba(255, 255, 255, 0.14)',
    borderTint: 'rgba(255, 255, 255, 0.5)',
    glow: '0 0 24px rgba(255, 255, 255, 0.3)',
    badgeText: 'ELT',
  },
  {
    tier: 'Champion',
    minXp: 16000,
    color: '#FFFFFF',
    bgTint: 'rgba(255, 255, 255, 0.18)',
    borderTint: 'rgba(255, 255, 255, 0.65)',
    glow: '0 0 26px rgba(255, 255, 255, 0.35)',
    badgeText: 'CMP',
  },
  {
    tier: 'Legend',
    minXp: 25000,
    color: '#FFFFFF',
    bgTint: 'rgba(255, 255, 255, 0.24)',
    borderTint: 'rgba(255, 255, 255, 0.85)',
    glow: '0 0 30px rgba(255, 255, 255, 0.45)',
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
