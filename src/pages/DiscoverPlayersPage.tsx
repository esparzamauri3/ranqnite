import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Check, Compass, Filter, MessageSquare, Mic, Search, UserPlus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useAppData } from '../contexts/AppDataContext';
import { AppShell } from '../components/layout/AppShell';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { GameBadge } from '../components/ui/GameBadge';
import { RankBadge } from '../components/ui/RankBadge';

export const DiscoverPlayersPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentProfile } = useAuth();
  const { profiles, games, friendIds, sendFriendRequest, startConversationWith } = useAppData();

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [gameFilter, setGameFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');
  const [languageFilter, setLanguageFilter] = useState('all');
  const [platformFilter, setPlatformFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [micFilter, setMicFilter] = useState('all');
  const [playstyleFilter, setPlaystyleFilter] = useState('all');
  const [rankTierFilter, setRankTierFilter] = useState('all');

  const regions = useMemo(() => Array.from(new Set(profiles.map((p) => p.region))), [profiles]);

  const filtered = useMemo(() => {
    return profiles.filter((p) => {
      if (p.id === currentProfile?.id) return false;
      if (
        query.trim() &&
        !p.username.toLowerCase().includes(query.toLowerCase()) &&
        !p.displayName.toLowerCase().includes(query.toLowerCase())
      ) {
        return false;
      }
      if (gameFilter !== 'all' && !p.games.some((g) => g.gameSlug === gameFilter)) return false;
      if (regionFilter !== 'all' && p.region !== regionFilter) return false;
      if (languageFilter !== 'all' && !p.languages.includes(languageFilter)) return false;
      if (platformFilter !== 'all' && !p.platforms.includes(platformFilter as never)) return false;
      if (availabilityFilter !== 'all' && p.availability !== availabilityFilter) return false;
      if (micFilter !== 'all' && p.micPreference !== micFilter) return false;
      if (playstyleFilter !== 'all' && p.playstyle !== playstyleFilter) return false;
      if (rankTierFilter !== 'all' && p.rankTier !== rankTierFilter) return false;
      return true;
    });
  }, [
    availabilityFilter,
    currentProfile?.id,
    gameFilter,
    languageFilter,
    micFilter,
    platformFilter,
    playstyleFilter,
    profiles,
    query,
    rankTierFilter,
    regionFilter,
  ]);

  const clearFilters = () => {
    setQuery('');
    setGameFilter('all');
    setRegionFilter('all');
    setLanguageFilter('all');
    setPlatformFilter('all');
    setAvailabilityFilter('all');
    setMicFilter('all');
    setPlaystyleFilter('all');
    setRankTierFilter('all');
  };

  return (
    <AppShell>
      <div className="space-y-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">Descubrir jugadores</h1>
          <p className="text-xs text-[#A1A1AA]">
            Encuentra compañeros compatibles por juego, región, idioma, plataforma y estilo competitivo.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="rq-card p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por nombre de usuario..."
                className="h-9 w-full rounded-xl border border-[#222226] bg-[#08080A] pl-9 pr-3 text-xs text-white focus:border-[#FFFFFF]/60 focus:outline-none"
              />
            </div>
            <Button variant="ghost" size="sm" onClick={clearFilters} icon={<Filter className="h-3.5 w-3.5" />}>
              Limpiar filtros
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <select value={gameFilter} onChange={(e) => setGameFilter(e.target.value)} className="h-9 rounded-xl border border-[#222226] bg-[#08080A] px-2.5 text-xs text-white">
              <option value="all">Todos los juegos</option>
              {games.map((g) => (
                <option key={g.id} value={g.slug}>{g.name}</option>
              ))}
            </select>

            <select value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)} className="h-9 rounded-xl border border-[#222226] bg-[#08080A] px-2.5 text-xs text-white">
              <option value="all">Todas las regiones</option>
              {regions.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>

            <select value={languageFilter} onChange={(e) => setLanguageFilter(e.target.value)} className="h-9 rounded-xl border border-[#222226] bg-[#08080A] px-2.5 text-xs text-white">
              <option value="all">Todos los idiomas</option>
              <option value="es">Español</option>
              <option value="en">English</option>
              <option value="pt">Português</option>
              <option value="fr">Français</option>
            </select>

            <select value={platformFilter} onChange={(e) => setPlatformFilter(e.target.value)} className="h-9 rounded-xl border border-[#222226] bg-[#08080A] px-2.5 text-xs text-white">
              <option value="all">Todas las plataformas</option>
              <option value="PC">PC</option>
              <option value="PlayStation">PlayStation</option>
              <option value="Xbox">Xbox</option>
              <option value="Nintendo Switch">Nintendo Switch</option>
            </select>

            <select value={availabilityFilter} onChange={(e) => setAvailabilityFilter(e.target.value)} className="h-9 rounded-xl border border-[#222226] bg-[#08080A] px-2.5 text-xs text-white">
              <option value="all">Cualquier disponibilidad</option>
              <option value="looking_for_squad">Buscando equipo</option>
              <option value="online">En línea</option>
              <option value="in_game">En partida</option>
            </select>

            <select value={micFilter} onChange={(e) => setMicFilter(e.target.value)} className="h-9 rounded-xl border border-[#222226] bg-[#08080A] px-2.5 text-xs text-white">
              <option value="all">Micrófono (todos)</option>
              <option value="always">Siempre</option>
              <option value="sometimes">A veces</option>
              <option value="no_mic">Sin micrófono</option>
            </select>

            <select value={playstyleFilter} onChange={(e) => setPlaystyleFilter(e.target.value)} className="h-9 rounded-xl border border-[#222226] bg-[#08080A] px-2.5 text-xs text-white">
              <option value="all">Cualquier estilo</option>
              <option value="competitive">Competitivo</option>
              <option value="tactical">Táctico</option>
              <option value="creative">Creativo</option>
              <option value="chill">Relajado / Chill</option>
            </select>

            <select value={rankTierFilter} onChange={(e) => setRankTierFilter(e.target.value)} className="h-9 rounded-xl border border-[#222226] bg-[#08080A] px-2.5 text-xs text-white">
              <option value="all">Nivel Ranqnite (todos)</option>
              <option value="Legend">Legend</option>
              <option value="Champion">Champion</option>
              <option value="Elite">Elite</option>
              <option value="Diamond">Diamond</option>
              <option value="Platinum">Platinum</option>
              <option value="Gold">Gold</option>
            </select>
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={<Compass className="h-7 w-7" />}
            title="Todavía no hay jugadores disponibles"
            description="No se encontraron jugadores reales con estos filtros. ¡Sé uno de los primeros o amplía tus criterios de búsqueda!"
            action={
              <Button variant="secondary" size="sm" onClick={clearFilters}>
                Limpiar filtros
              </Button>
            }
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filtered.map((player) => {
              const isFriend = friendIds.includes(player.id);
              const primaryGame = player.games[0];
              return (
                <div key={player.id} className="rq-card p-5 flex flex-col justify-between gap-4 hover:border-[#3F3F46] transition-colors">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <Link to={`/profile/${player.username}`} className="flex items-center gap-3 min-w-0">
                        <Avatar src={player.avatarUrl} name={player.displayName} size="lg" status={player.availability} />
                        <div className="min-w-0">
                          <h2 className="truncate font-display text-base font-bold text-white hover:text-[#FFFFFF]">
                            {player.displayName}
                          </h2>
                          <p className="text-xs text-[#A1A1AA]">@{player.username} • {player.region}</p>
                        </div>
                      </Link>
                      <RankBadge tier={player.rankTier} level={player.level} />
                    </div>

                    <p className="mt-3 line-clamp-2 text-xs text-[#D4D4D8]">{player.bio}</p>

                    <div className="mt-3.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                      {primaryGame && (
                        <GameBadge gameSlug={primaryGame.gameSlug} gameName={`${primaryGame.gameName} • ${primaryGame.inGameRank}`} size="xs" />
                      )}
                      <span className="rounded-lg border border-[#222226] bg-[#121214] px-2.5 py-1 text-[#D4D4D8]">
                        {player.platforms.join(', ')}
                      </span>
                      <span className="rounded-lg border border-[#222226] bg-[#121214] px-2.5 py-1 text-[#D4D4D8] inline-flex items-center gap-1">
                        <Mic className="h-3 w-3 text-[#FFFFFF]" />
                        {player.micPreference === 'always' ? 'Micrófono' : player.micPreference === 'sometimes' ? 'Mic ocasional' : 'Sin mic'}
                      </span>
                      <span className="rounded-lg border border-[#222226] bg-[#121214] px-2.5 py-1 uppercase text-[#A1A1AA]">
                        {player.languages.join(' / ')}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-[#222226] pt-3.5">
                    <Button
                      variant={isFriend ? 'secondary' : 'primary'}
                      size="sm"
                      onClick={() => sendFriendRequest(player.id)}
                      icon={isFriend ? <Check className="h-3.5 w-3.5 text-[#FFFFFF]" /> : <UserPlus className="h-3.5 w-3.5" />}
                    >
                      {isFriend ? 'Amigos' : 'Agregar'}
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={<MessageSquare className="h-3.5 w-3.5" />}
                      onClick={async () => {
                        const convId = await startConversationWith(player.id);
                        navigate(`/messages?conv=${convId}`);
                      }}
                    >
                      Invitar / Chat
                    </Button>
                    <Link to={`/profile/${player.username}`} className="ml-auto text-xs font-medium text-[#FFFFFF] hover:underline">
                      Ver perfil
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
};
