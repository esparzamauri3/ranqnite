import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Check, Plus, Sparkles, Users } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { AppShell } from '../components/layout/AppShell';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';

export const CommunitiesPage: React.FC = () => {
  const { communities, toggleJoinCommunity } = useAppData();
  const [category, setCategory] = useState('all');

  const filtered = communities.filter((c) => category === 'all' || c.category === category);

  return (
    <AppShell>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Comunidades y Grupos</h1>
            <p className="text-xs text-[#9CA3B8]">
              Únete a comunidades por videojuego, región, idioma o estilo competitivo.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'Todas' },
            { id: 'competitive', label: 'Competitivo' },
            { id: 'game', label: 'Por videojuego' },
            { id: 'region', label: 'Por región' },
            { id: 'casual', label: 'Casual / Chill' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                category === cat.id
                  ? 'bg-[#B8FF2E] text-[#0A0B0E] font-semibold'
                  : 'bg-[#12141A] text-[#A5ADBE] border border-[#232836] hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<Sparkles className="h-7 w-7" />}
            title="Todavía no hay comunidades en esta categoría"
            description="Las comunidades creadas por los usuarios aparecerán aquí."
          />
        ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((comm) => (
            <div key={comm.id} className="rq-card overflow-hidden flex flex-col justify-between">
              <div>
                <div className={`h-24 bg-gradient-to-r ${comm.coverGradient} p-4 flex items-end justify-between border-b border-[#232836]`}>
                  <span className="rounded-lg bg-black/50 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#D9FF85]">
                    {comm.category}
                  </span>
                  {comm.userRole && (
                    <span className="rounded-full bg-[#7C5CFF]/30 border border-[#7C5CFF]/50 px-2.5 py-0.5 text-[10px] font-semibold text-white uppercase">
                      {comm.userRole}
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <Link to={`/communities/${comm.slug}`} className="font-display text-lg font-bold text-white hover:text-[#B8FF2E]">
                    {comm.name}
                  </Link>
                  <p className="mt-1.5 text-xs text-[#CBD5E1] line-clamp-2">{comm.description}</p>

                  {comm.upcomingEvent && (
                    <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#232836] bg-[#161922] px-3 py-2 text-[11px] text-[#CBD5E1]">
                      <Calendar className="h-3.5 w-3.5 text-[#B8FF2E] shrink-0" />
                      <span className="truncate">
                        Próximo evento: <strong>{comm.upcomingEvent.title}</strong> ({comm.upcomingEvent.date})
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#232836] px-5 py-3.5">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#8E96AD]">
                  <Users className="h-3.5 w-3.5" /> {comm.membersCount.toLocaleString()} miembros
                </span>
                <div className="flex items-center gap-2">
                  <Link to={`/communities/${comm.slug}`} className="text-xs font-medium text-[#A5ADBE] hover:text-white">
                    Abrir
                  </Link>
                  <Button
                    variant={comm.isJoined ? 'secondary' : 'primary'}
                    size="sm"
                    onClick={() => toggleJoinCommunity(comm.id)}
                    icon={comm.isJoined ? <Check className="h-3.5 w-3.5 text-[#B8FF2E]" /> : <Plus className="h-3.5 w-3.5" />}
                  >
                    {comm.isJoined ? 'Miembro' : 'Unirse'}
                  </Button>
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
