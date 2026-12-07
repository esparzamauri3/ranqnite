import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Gamepad2, MapPin, Trophy, Users, Video } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { AppShell } from '../components/layout/AppShell';
import { PostCard } from '../components/social/PostCard';
import { Avatar } from '../components/ui/Avatar';
import { EmptyState } from '../components/ui/EmptyState';
import { RankBadge } from '../components/ui/RankBadge';

export const GameDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { games, profiles, posts, squads, maps, clips, communities } = useAppData();
  const [tab, setTab] = useState<'overview' | 'players' | 'squads' | 'maps' | 'clips'>('overview');

  const game = games.find((g) => g.slug === slug) ?? games[0];
  const gamePlayers = profiles.filter((p) => p.games.some((ug) => ug.gameSlug === game.slug));
  const gamePosts = posts.filter((p) => p.gameSlug === game.slug);
  const gameSquads = squads.filter((s) => s.gameSlug === game.slug);
  const gameMaps = maps.filter((m) => m.gameSlug === game.slug);
  const gameClips = clips.filter((c) => c.gameSlug === game.slug);
  const gameCommunities = communities.filter((c) => c.gameSlug === game.slug);

  return (
    <AppShell>
      <div className="space-y-5">
        <Link to="/games" className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA] hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Volver al catálogo
        </Link>

        <div className="rq-card overflow-hidden">
          <div className="relative h-40 border-b border-[#222226]">
            <img src={game.coverUrl} alt="" className="h-full w-full object-cover grayscale contrast-125" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 flex flex-wrap items-end justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-black/70 backdrop-blur-md p-2.5">
                  <img src={game.logoUrl} alt={game.name} className="h-full w-full object-contain" />
                </div>
                <div>
                  <h1 className="font-display text-3xl font-extrabold text-white">{game.name}</h1>
                  <p className="text-xs text-[#D4D4D8]">
                    {game.genre} • {game.publisher}
                  </p>
                </div>
              </div>
              <div className="flex gap-3 text-xs">
                <div className="rounded-xl border border-white/10 bg-black/50 backdrop-blur-sm px-4 py-2 text-center">
                  <p className="font-mono text-base font-bold text-white">{gamePlayers.length}</p>
                  <p className="text-[#A1A1AA]">Jugadores</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/50 backdrop-blur-sm px-4 py-2 text-center">
                  <p className="font-mono text-base font-bold text-[#FFFFFF]">{gameSquads.length}</p>
                  <p className="text-[#A1A1AA]">Equipos</p>
                </div>
              </div>
            </div>
          </div>
          <div className="px-6 py-3 text-xs text-[#A1A1AA]">{game.description}</div>
        </div>

        {/* Sub-navigation */}
        <div className="flex flex-wrap gap-2 border-b border-[#222226] pb-3">
          {[
            { id: 'overview', label: 'Actividad y Comunidades', icon: Gamepad2 },
            { id: 'players', label: `Jugadores (${gamePlayers.length})`, icon: Users },
            { id: 'squads', label: `Equipos (${gameSquads.length})`, icon: Trophy },
            { id: 'maps', label: `Mapas (${gameMaps.length})`, icon: MapPin },
            { id: 'clips', label: `Clips (${gameClips.length})`, icon: Video },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id as typeof tab)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                  tab === item.id
                    ? 'bg-[#FFFFFF] text-[#000000] font-semibold'
                    : 'bg-[#0B0B0C] text-[#A5ADBE] border border-[#222226] hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {tab === 'overview' && (
          <div className="space-y-4">
            {gameCommunities.length > 0 && (
              <div className="grid gap-3 sm:grid-cols-2">
                {gameCommunities.map((c) => (
                  <Link key={c.id} to={`/communities/${c.slug}`} className="rq-card p-4 hover:border-[#3F3F46]">
                    <h3 className="font-display text-sm font-bold text-white">{c.name}</h3>
                    <p className="mt-1 text-xs text-[#A1A1AA] line-clamp-2">{c.description}</p>
                  </Link>
                ))}
              </div>
            )}
            {gamePosts.length === 0 ? (
              <EmptyState
                icon={<Gamepad2 className="h-7 w-7" />}
                title={`Sin publicaciones en ${game.name} todavía`}
                description="Sé el primero en compartir una jugada, estrategia o resultado en este videojuego."
              />
            ) : (
              gamePosts.map((p) => <PostCard key={p.id} post={p} />)
            )}
          </div>
        )}

        {tab === 'players' && (
          gamePlayers.length === 0 ? (
            <EmptyState
              icon={<Users className="h-7 w-7" />}
              title={`Todavía no hay jugadores en ${game.name}`}
              description="Cuando los usuarios agreguen este título a su perfil aparecerán aquí."
            />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {gamePlayers.map((pl) => (
                <Link key={pl.id} to={`/profile/${pl.username}`} className="rq-card p-4 flex items-center justify-between hover:border-[#3F3F46]">
                  <div className="flex items-center gap-3">
                    <Avatar name={pl.displayName} size="md" status={pl.availability} />
                    <div>
                      <p className="font-display text-sm font-bold text-white">{pl.displayName}</p>
                      <p className="text-xs text-[#A1A1AA]">{pl.region}</p>
                    </div>
                  </div>
                  <RankBadge tier={pl.rankTier} level={pl.level} />
                </Link>
              ))}
            </div>
          )
        )}

        {tab === 'squads' && (
          gameSquads.length === 0 ? (
            <EmptyState
              icon={<Trophy className="h-7 w-7" />}
              title={`No hay equipos abiertos en ${game.name}`}
              description="Crea una búsqueda de equipo para encontrar compañeros."
            />
          ) : (
            <div className="space-y-3">
              {gameSquads.map((sq) => (
                <Link key={sq.id} to="/squads" className="block rq-card p-4 hover:border-[#3F3F46]">
                  <div className="flex justify-between text-xs text-[#FFFFFF] font-semibold">
                    <span>{sq.mode}</span>
                    <span>{sq.currentPlayers}/{sq.playersNeeded}</span>
                  </div>
                  <p className="mt-1 font-display text-sm font-bold text-white">{sq.title}</p>
                  <p className="text-xs text-[#A1A1AA]">{sq.region} • Rango {sq.desiredRank}</p>
                </Link>
              ))}
            </div>
          )
        )}

        {tab === 'maps' && (
          gameMaps.length === 0 ? (
            <EmptyState
              icon={<MapPin className="h-7 w-7" />}
              title={`Sin mapas publicados en ${game.name}`}
              description="Comparte un código de mapa creativo desde la sección Mapas."
            />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {gameMaps.map((m) => (
                <div key={m.id} className="rq-card p-4">
                  <p className="font-display text-sm font-bold text-white">{m.name}</p>
                  <p className="mt-1 font-mono text-xs text-[#FFFFFF]">{m.code}</p>
                  <p className="mt-1.5 text-xs text-[#A1A1AA]">{m.description}</p>
                </div>
              ))}
            </div>
          )
        )}

        {tab === 'clips' && (
          gameClips.length === 0 ? (
            <EmptyState
              icon={<Video className="h-7 w-7" />}
              title={`Sin clips en ${game.name}`}
              description="Los clips compartidos por la comunidad aparecerán aquí."
            />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {gameClips.map((c) => (
                <div key={c.id} className="rq-card p-4">
                  <p className="font-display text-sm font-bold text-white">{c.title}</p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">@{c.author.username} • {c.viewsCount} vistas</p>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </AppShell>
  );
};
