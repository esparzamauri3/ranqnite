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
            <p className="text-xs text-[#A1A1AA]">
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
                  ? 'bg-[#FFFFFF] text-[#000000] font-semibold'
                  : 'bg-[#0B0B0C] text-[#A5ADBE] border border-[#222226] hover:text-white'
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
                <div className={`h-24 bg-gradient-to-r ${comm.coverGradient} p-4 flex items-end justify-between border-b border-[#222226]`}>
                  <span className="rounded-lg bg-black/50 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#F4F4F5]">
                    {comm.category}
                  </span>
                  {comm.userRole && (
                    <span className="rounded-full bg-[#FFFFFF]/30 border border-[#FFFFFF]/50 px-2.5 py-0.5 text-[10px] font-semibold text-white uppercase">
                      {comm.userRole}
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <Link to={`/communities/${comm.slug}`} className="font-display text-lg font-bold text-white hover:text-[#FFFFFF]">
                    {comm.name}
                  </Link>
                  <p className="mt-1.5 text-xs text-[#D4D4D8] line-clamp-2">{comm.description}</p>

                  {comm.upcomingEvent && (
                    <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#222226] bg-[#121214] px-3 py-2 text-[11px] text-[#D4D4D8]">
                      <Calendar className="h-3.5 w-3.5 text-[#FFFFFF] shrink-0" />
                      <span className="truncate">
                        Próximo evento: <strong>{comm.upcomingEvent.title}</strong> ({comm.upcomingEvent.date})
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#222226] px-5 py-3.5">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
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
                    icon={comm.isJoined ? <Check className="h-3.5 w-3.5 text-[#FFFFFF]" /> : <Plus className="h-3.5 w-3.5" />}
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
