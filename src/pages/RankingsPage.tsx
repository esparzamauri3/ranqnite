import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Calendar, Crown, History, Trophy } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useAppData } from '../contexts/AppDataContext';
import { formatRelativeTime } from '../utils/format';
import { RANQNITE_RANKS } from '../utils/ranks';
import { AppShell } from '../components/layout/AppShell';
import { Avatar } from '../components/ui/Avatar';
import { RankBadge, RankProgressCard } from '../components/ui/RankBadge';

type LeaderboardScope = 'global' | 'region' | 'game' | 'friends';

export const RankingsPage: React.FC = () => {
  const { currentProfile } = useAuth();
  const { profiles, games, friendIds, seasons, achievements, xpHistory } = useAppData();

  const [scope, setScope] = useState<LeaderboardScope>('global');
  const [selectedGame, setSelectedGame] = useState('fortnite');
  const [selectedRegion, setSelectedRegion] = useState('all');

  const activeSeason = seasons.find((s) => s.isActive) ?? seasons[0];

  const rankedPlayers = useMemo(() => {
    let list = [...profiles];
    if (scope === 'friends' && currentProfile) {
      list = list.filter((p) => p.id === currentProfile.id || friendIds.includes(p.id));
    } else if (scope === 'game') {
      list = list.filter((p) => p.games.some((g) => g.gameSlug === selectedGame));
    } else if (scope === 'region' && selectedRegion !== 'all') {
      list = list.filter((p) => p.region === selectedRegion);
    }
    return list.sort((a, b) => b.xp - a.xp);
  }, [currentProfile, friendIds, profiles, scope, selectedGame, selectedRegion]);

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
              <Trophy className="h-6 w-6 text-[#B8FF2E]" /> Rankings y Progresión Ranqnite
            </h1>
            <p className="text-xs text-[#9CA3B8]">
              Clasificación de comunidad validada en servidor, separada de los rangos competitivos propios de cada juego.
            </p>
          </div>
          {activeSeason && (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#7C5CFF]/40 bg-[#7C5CFF]/15 px-3 py-1.5 text-xs font-medium text-[#C4B5FD]">
              <Calendar className="h-3.5 w-3.5" /> {activeSeason.name}
            </span>
          )}
        </div>

        {currentProfile && <RankProgressCard xp={currentProfile.xp} />}

        {/* Rank Tiers Overview */}
        <div className="rq-card p-5">
          <h2 className="font-display text-sm font-bold text-white mb-3">Escalera de rangos Ranqnite</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {RANQNITE_RANKS.map((r) => (
              <div
                key={r.tier}
                className={`rounded-xl border p-2.5 text-center ${
                  currentProfile?.rankTier === r.tier
                    ? 'border-[#B8FF2E] bg-[#B8FF2E]/10'
                    : 'border-[#232836] bg-[#0D0F14]'
                }`}
              >
                <RankBadge tier={r.tier} size="sm" />
                <p className="mt-1.5 font-mono text-[10px] text-[#8E96AD]">{r.minXp.toLocaleString()} XP</p>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'global', label: 'Global' },
              { id: 'region', label: 'Por región' },
              { id: 'game', label: 'Por videojuego' },
              { id: 'friends', label: 'Entre amigos' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setScope(item.id as LeaderboardScope)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                  scope === item.id
                    ? 'bg-[#B8FF2E] text-[#0A0B0E] font-semibold'
                    : 'bg-[#12141A] text-[#A5ADBE] border border-[#232836]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {scope === 'game' && (
            <select
              value={selectedGame}
              onChange={(e) => setSelectedGame(e.target.value)}
              className="h-9 rounded-xl border border-[#232836] bg-[#12141A] px-3 text-xs text-white"
            >
              {games.map((g) => (
                <option key={g.id} value={g.slug}>{g.name}</option>
              ))}
            </select>
          )}

          {scope === 'region' && (
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="h-9 rounded-xl border border-[#232836] bg-[#12141A] px-3 text-xs text-white"
            >
              <option value="all">Todas</option>
              <option value="LATAM Norte">LATAM Norte</option>
              <option value="LATAM Sur">LATAM Sur</option>
              <option value="Europa Oeste">Europa Oeste</option>
              <option value="NA East">NA East</option>
              <option value="Brasil / Sur">Brasil / Sur</option>
            </select>
          )}
        </div>

        {/* Leaderboard Table */}
        <div className="rq-card overflow-hidden">
          {rankedPlayers.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#8E96AD]">
              Todavía no hay jugadores registrados en esta clasificación.
            </div>
          ) : (
          <div className="divide-y divide-[#232836]">
            {rankedPlayers.map((pl, idx) => (
              <Link
                key={pl.id}
                to={`/profile/${pl.username}`}
                className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-[#161922] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                      idx === 0
                        ? 'bg-[#B8FF2E] text-[#0A0B0E]'
                        : idx === 1
                        ? 'bg-slate-300 text-[#0A0B0E]'
                        : idx === 2
                        ? 'bg-amber-500/80 text-[#0A0B0E]'
                        : 'bg-[#181B23] text-[#8E96AD]'
                    }`}
                  >
                    {idx === 0 ? <Crown className="h-3.5 w-3.5" /> : `#${idx + 1}`}
                  </span>
                  <Avatar src={pl.avatarUrl} name={pl.displayName} size="sm" status={pl.availability} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">{pl.displayName}</p>
                    <p className="truncate text-[11px] text-[#8E96AD]">
                      @{pl.username} • {pl.region} • {pl.games[0]?.gameName} ({pl.games[0]?.inGameRank})
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <RankBadge tier={pl.rankTier} level={pl.level} />
                  <span className="font-mono text-xs font-bold text-white w-20 text-right">
                    {pl.xp.toLocaleString()} XP
                  </span>
                </div>
              </Link>
            ))}
          </div>
          )}
        </div>

        {/* Achievements & XP History */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rq-card p-5">
            <h3 className="flex items-center gap-2 font-display text-sm font-bold text-white mb-3">
              <Award className="h-4 w-4 text-[#B8FF2E]" /> Logros de comunidad
            </h3>
            <div className="space-y-2.5">
              {achievements.map((ach) => (
                <div key={ach.id} className="rounded-xl border border-[#232836] bg-[#0D0F14] p-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-white">{ach.name}</p>
                    <p className="text-[11px] text-[#8E96AD]">{ach.description}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#B8FF2E]">+{ach.xpReward} XP</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rq-card p-5">
            <h3 className="flex items-center gap-2 font-display text-sm font-bold text-white mb-3">
              <History className="h-4 w-4 text-[#7C5CFF]" /> Historial de experiencia reciente
            </h3>
            <div className="space-y-2.5">
              {xpHistory.map((tx) => (
                <div key={tx.id} className="rounded-xl border border-[#232836] bg-[#0D0F14] p-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-white">{tx.label}</p>
                    <p className="text-[11px] text-[#7B839B]">{formatRelativeTime(tx.createdAt)}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#B8FF2E]">+{tx.xpDelta} XP</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
};
