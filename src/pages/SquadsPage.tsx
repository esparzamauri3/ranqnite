import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, MessageSquare, Mic, MicOff, Plus, Users } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useAppData } from '../contexts/AppDataContext';
import type { Squad } from '../types';
import { formatRelativeTime } from '../utils/format';
import { AppShell } from '../components/layout/AppShell';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { GameBadge } from '../components/ui/GameBadge';
import { Modal } from '../components/ui/Modal';
import { RankBadge } from '../components/ui/RankBadge';

export const SquadsPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentProfile } = useAuth();
  const { squads, games, createSquad, requestJoinSquad, startConversationWith } = useAppData();

  const [gameFilter, setGameFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);

  // Form state
  const [gameId, setGameId] = useState(games[0]?.id ?? 'game-fortnite');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [region, setRegion] = useState('LATAM Norte');
  const [platform, setPlatform] = useState<Squad['platform']>('Crossplay');
  const [mode, setMode] = useState('Ranked Zero Build');
  const [playersNeeded, setPlayersNeeded] = useState(2);
  const [desiredRank, setDesiredRank] = useState('Platinum+');
  const [language, setLanguage] = useState('es');
  const [micRequired, setMicRequired] = useState(true);

  const filtered = useMemo(() => {
    return squads.filter((s) => {
      if (gameFilter !== 'all' && s.gameSlug !== gameFilter) return false;
      if (regionFilter !== 'all' && s.region !== regionFilter) return false;
      return true;
    });
  }, [gameFilter, regionFilter, squads]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createSquad({
      gameId,
      title: title.trim(),
      description: description.trim(),
      region,
      platform,
      mode,
      playersNeeded,
      desiredRank,
      language,
      micRequired,
    });
    setTitle('');
    setDescription('');
    setModalOpen(false);
  };

  return (
    <AppShell>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Buscar equipo — Find a Squad</h1>
            <p className="text-xs text-[#9CA3B8]">Únete a un escuadrón abierto o publica el tuyo para completar tu grupo.</p>
          </div>
          <Button variant="primary" icon={<Plus className="h-4 w-4" />} onClick={() => setModalOpen(true)}>
            Publicar búsqueda de equipo
          </Button>
        </div>

        {/* Filters */}
        <div className="rq-card p-3.5 flex flex-wrap gap-3">
          <select value={gameFilter} onChange={(e) => setGameFilter(e.target.value)} className="h-9 rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-xs text-white">
            <option value="all">Todos los juegos</option>
            {games.map((g) => (
              <option key={g.id} value={g.slug}>{g.name}</option>
            ))}
          </select>
          <select value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)} className="h-9 rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-xs text-white">
            <option value="all">Todas las regiones</option>
            <option value="LATAM Norte">LATAM Norte</option>
            <option value="LATAM Sur">LATAM Sur</option>
            <option value="Europa Oeste">Europa Oeste</option>
            <option value="NA East">NA East</option>
          </select>
        </div>

        {/* Squad Cards */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={<Users className="h-7 w-7" />}
            title="No hay escuadrones abiertos todavía"
            description="Publica una búsqueda de equipo para encontrar compañeros reales de tu región e idioma."
            action={
              <Button variant="primary" size="sm" icon={<Plus className="h-4 w-4" />} onClick={() => setModalOpen(true)}>
                Publicar búsqueda de equipo
              </Button>
            }
          />
        ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((sq) => {
            const isMember = currentProfile ? sq.memberIds.includes(currentProfile.id) : false;
            const isPending = currentProfile ? sq.pendingRequestIds.includes(currentProfile.id) : false;
            return (
              <div key={sq.id} className="rq-card p-5 flex flex-col justify-between gap-4 hover:border-[#32384A] transition-colors">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <GameBadge gameSlug={sq.gameSlug} gameName={sq.gameName} size="xs" />
                      <span className="text-xs text-[#9CA3B8]">{sq.mode}</span>
                    </div>
                    <span className="font-mono text-xs text-[#9CA3B8]">
                      {sq.currentPlayers}/{sq.playersNeeded} jugadores
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-base font-bold text-white">{sq.title}</h2>
                  <p className="mt-1.5 text-xs text-[#CBD5E1]">{sq.description}</p>

                  <div className="mt-3.5 flex flex-wrap gap-2 text-[11px] text-[#9CA3B8]">
                    <span className="inline-flex items-center gap-1 rounded-lg border border-[#232836] bg-[#161922] px-2.5 py-1">
                      <Globe className="h-3 w-3 text-[#38BDF8]" /> {sq.region}
                    </span>
                    <span className="rounded-lg border border-[#232836] bg-[#161922] px-2.5 py-1">
                      {sq.platform}
                    </span>
                    <span className="rounded-lg border border-[#232836] bg-[#161922] px-2.5 py-1">
                      Rango: {sq.desiredRank}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg border border-[#232836] bg-[#161922] px-2.5 py-1">
                      {sq.micRequired ? <Mic className="h-3 w-3 text-[#B8FF2E]" /> : <MicOff className="h-3 w-3" />}
                      {sq.micRequired ? 'Mic requerido' : 'Mic opcional'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#232836] pt-3.5">
                  <div className="flex items-center gap-2">
                    <Avatar src={sq.creator.avatarUrl} name={sq.creator.displayName} size="sm" />
                    <div>
                      <p className="text-xs font-semibold text-white">{sq.creator.displayName}</p>
                      <p className="text-[10px] text-[#7B839B]">{formatRelativeTime(sq.createdAt)}</p>
                    </div>
                    <RankBadge tier={sq.creator.rankTier} size="sm" showLabel={false} />
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={async () => {
                        const convId = await startConversationWith(sq.creatorId);
                        navigate(`/messages?conv=${convId}`);
                      }}
                      icon={<MessageSquare className="h-3.5 w-3.5" />}
                    >
                      Contactar
                    </Button>
                    <Button
                      variant={isMember || isPending ? 'secondary' : 'primary'}
                      size="sm"
                      disabled={isMember || isPending}
                      onClick={() => requestJoinSquad(sq.id)}
                      icon={<Users className="h-3.5 w-3.5" />}
                    >
                      {isMember ? 'En el equipo' : isPending ? 'Solicitado' : 'Solicitar unirse'}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Publicar búsqueda de equipo" subtitle="Encuentra compañeros compatibles para tu próxima sesión">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1] mb-1">Videojuego</label>
              <select value={gameId} onChange={(e) => setGameId(e.target.value)} className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white">
                {games.map((g) => (
                  <option key={g.id} value={g.id}>{g.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1] mb-1">Modo de partida</label>
              <input value={mode} onChange={(e) => setMode(e.target.value)} className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#CBD5E1] mb-1">Título de la búsqueda *</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="ej. Busco dúo para Fortnite Ranked Zero Build"
              className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1] mb-1">Región</label>
              <input value={region} onChange={(e) => setRegion(e.target.value)} className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1] mb-1">Plataforma</label>
              <select value={platform} onChange={(e) => setPlatform(e.target.value as Squad['platform'])} className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white">
                <option value="Crossplay">Crossplay</option>
                <option value="PC">PC</option>
                <option value="PlayStation">PlayStation</option>
                <option value="Xbox">Xbox</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1] mb-1">Jugadores totales</label>
              <input type="number" min={2} max={16} value={playersNeeded} onChange={(e) => setPlayersNeeded(Number(e.target.value))} className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white" />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1] mb-1">Rango deseado</label>
              <input value={desiredRank} onChange={(e) => setDesiredRank(e.target.value)} className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1] mb-1">Idioma</label>
              <select value={language} onChange={(e) => setLanguage(e.target.value)} className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white">
                <option value="es">Español</option>
                <option value="en">English</option>
                <option value="pt">Português</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#CBD5E1] mb-1">Descripción</label>
            <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe tu estilo de juego, horarios o requisitos..." className="w-full rounded-xl border border-[#232836] bg-[#0D0F14] p-3 text-sm text-white" />
          </div>

          <label className="flex items-center gap-2 text-xs text-[#CBD5E1] cursor-pointer">
            <input type="checkbox" checked={micRequired} onChange={(e) => setMicRequired(e.target.checked)} />
            Requiere micrófono para comunicación
          </label>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancelar</Button>
            <Button type="submit" variant="primary">Publicar equipo</Button>
          </div>
        </form>
      </Modal>
    </AppShell>
  );
};
