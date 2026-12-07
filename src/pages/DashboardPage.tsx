import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Flame, Plus, Sparkles, Trophy, Users } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useAppData } from '../contexts/AppDataContext';
import { AppShell } from '../components/layout/AppShell';
import { CreatePostModal } from '../components/social/CreatePostModal';
import { PostCard } from '../components/social/PostCard';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';

export const DashboardPage: React.FC = () => {
  const { currentProfile } = useAuth();
  const { posts, squads, clips, maps } = useAppData();
  const [postModalOpen, setPostModalOpen] = useState(false);

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Welcome / Operations Header */}
        <section className="rounded-2xl border border-[#2E2E34] bg-gradient-to-br from-[#121214] via-[#0B0B0C] to-[#0A0A0C] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#FFFFFF]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Centro de operaciones • {currentProfile?.rankTier ?? 'Bronze'}</span>
              </div>
              <h1 className="mt-1 font-display text-2xl font-bold text-white">
                Hola, {currentProfile?.displayName ?? 'Jugador'}
              </h1>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                Hay {squads.length} escuadrones activos buscando compañeros y novedades en tu comunidad.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Button variant="primary" size="sm" icon={<Plus className="h-4 w-4" />} onClick={() => setPostModalOpen(true)}>
                Publicar
              </Button>
              <Link to="/squads">
                <Button variant="secondary" size="sm" icon={<Users className="h-4 w-4 text-[#FFFFFF]" />}>
                  Buscar equipo
                </Button>
              </Link>
              <Link to="/players">
                <Button variant="violet" size="sm" icon={<Compass className="h-4 w-4" />}>
                  Descubrir jugadores
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Highlights */}
        <section className="grid gap-3 sm:grid-cols-3">
          <Link to="/clips" className="rq-card p-4 hover:border-[#FFFFFF]/40 transition-colors">
            <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
              <span>Clips populares</span>
              <Flame className="h-4 w-4 text-[#FFFFFF]" />
            </div>
            <p className="mt-2 font-display text-lg font-bold text-white">{clips.length} destacados</p>
            <p className="text-[11px] text-[#71717A]">Explora jugadas de Fortnite y Valorant</p>
          </Link>
          <Link to="/maps" className="rq-card p-4 hover:border-[#FFFFFF]/40 transition-colors">
            <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
              <span>Mapas recomendados</span>
              <Sparkles className="h-4 w-4 text-[#FFFFFF]" />
            </div>
            <p className="mt-2 font-display text-lg font-bold text-white">{maps.length} islas activas</p>
            <p className="text-[11px] text-[#71717A]">Códigos UEFN verificados</p>
          </Link>
          <Link to="/rankings" className="rq-card p-4 hover:border-[#D4D4D8]/40 transition-colors">
            <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
              <span>Temporada 1</span>
              <Trophy className="h-4 w-4 text-[#D4D4D8]" />
            </div>
            <p className="mt-2 font-display text-lg font-bold text-white">{currentProfile?.xp.toLocaleString()} XP</p>
            <p className="text-[11px] text-[#71717A]">Ver leaderboard global</p>
          </Link>
        </section>

        {/* Personalized Feed */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white">Feed reciente</h2>
            <Link to="/feed" className="text-xs font-medium text-[#FFFFFF] hover:underline">
              Ir al feed completo
            </Link>
          </div>
          {posts.length === 0 ? (
            <EmptyState
              icon={<Flame className="h-7 w-7" />}
              title="No hay publicaciones todavía"
              description="Cuando los jugadores reales publiquen clips, mapas o resultados aparecerán aquí. ¡Sé el primero!"
              action={
                <Button variant="primary" size="sm" icon={<Plus className="h-4 w-4" />} onClick={() => setPostModalOpen(true)}>
                  Crear primera publicación
                </Button>
              }
            />
          ) : (
            posts.slice(0, 4).map((post) => <PostCard key={post.id} post={post} />)
          )}
        </section>
      </div>

      <CreatePostModal open={postModalOpen} onClose={() => setPostModalOpen(false)} />
    </AppShell>
  );
};
