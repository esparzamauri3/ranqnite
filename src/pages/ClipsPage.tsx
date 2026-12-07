import React, { useState } from 'react';
import { Eye, Heart, Play, Video } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { formatDuration, formatRelativeTime } from '../utils/format';
import { AppShell } from '../components/layout/AppShell';
import { Avatar } from '../components/ui/Avatar';
import { EmptyState } from '../components/ui/EmptyState';
import { GameBadge } from '../components/ui/GameBadge';

export const ClipsPage: React.FC = () => {
  const { clips } = useAppData();
  const [gameFilter, setGameFilter] = useState('all');

  const filtered = clips.filter((c) => gameFilter === 'all' || c.gameSlug === gameFilter);

  return (
    <AppShell>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Clips y Jugadas Destacadas</h1>
            <p className="text-xs text-[#9CA3B8]">Los mejores momentos de la comunidad en Fortnite, Valorant y más.</p>
          </div>
          <select
            value={gameFilter}
            onChange={(e) => setGameFilter(e.target.value)}
            className="h-9 rounded-xl border border-[#232836] bg-[#12141A] px-3 text-xs text-white"
          >
            <option value="all">Todos los juegos</option>
            <option value="fortnite">Fortnite</option>
            <option value="valorant">Valorant</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<Video className="h-7 w-7" />}
            title="Todavía no hay clips compartidos"
            description="Cuando los jugadores publiquen sus mejores jugadas en el feed o en clips aparecerán aquí."
          />
        ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((clip) => (
            <div key={clip.id} className="rq-card overflow-hidden flex flex-col justify-between group">
              <div className={`relative h-44 bg-gradient-to-br ${clip.thumbnailGradient} flex items-center justify-center border-b border-[#232836]`}>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black/60 border border-white/20 text-[#B8FF2E] group-hover:scale-110 transition-transform">
                  <Play className="h-5 w-5 fill-[#B8FF2E]" />
                </div>
                <div className="absolute top-3 left-3">
                  <GameBadge gameSlug={clip.gameSlug} gameName={clip.gameName} size="xs" />
                </div>
                <span className="absolute bottom-3 right-3 rounded-md bg-black/75 px-2 py-0.5 font-mono text-[11px] text-white">
                  {formatDuration(clip.durationSec)}
                </span>
              </div>

              <div className="p-4">
                <h2 className="font-display text-sm font-bold text-white line-clamp-1">{clip.title}</h2>
                <div className="mt-2.5 flex items-center gap-2">
                  <Avatar name={clip.author.displayName} size="xs" />
                  <span className="text-xs text-[#CBD5E1]">@{clip.author.username}</span>
                  <span className="text-[11px] text-[#7B839B]">• {formatRelativeTime(clip.createdAt)}</span>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-[#232836] pt-3 text-xs text-[#8E96AD]">
                  <span className="inline-flex items-center gap-1"><Eye className="h-3.5 w-3.5" /> {clip.viewsCount}</span>
                  <span className="inline-flex items-center gap-1"><Heart className="h-3.5 w-3.5 text-rose-400" /> {clip.likesCount}</span>
                  <span className="inline-flex items-center gap-1 text-[#B8FF2E]"><Video className="h-3.5 w-3.5" /> HD</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}
      </div>
    </AppShell>
  );
};
