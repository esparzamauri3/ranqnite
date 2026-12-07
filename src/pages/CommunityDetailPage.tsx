import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Check, Plus, ShieldCheck, Users } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { AppShell } from '../components/layout/AppShell';
import { PostCard } from '../components/social/PostCard';
import { Button } from '../components/ui/Button';

export const CommunityDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { communities, posts, toggleJoinCommunity } = useAppData();

  const community = communities.find((c) => c.slug === slug) ?? communities[0];
  const relatedPosts = community.gameSlug ? posts.filter((p) => p.gameSlug === community.gameSlug) : posts;

  return (
    <AppShell>
      <div className="space-y-5">
        <Link to="/communities" className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA] hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Todas las comunidades
        </Link>

        <div className={`rq-card overflow-hidden bg-gradient-to-br ${community.coverGradient} p-6`}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <span className="rounded-lg bg-black/40 px-2.5 py-1 font-mono text-[11px] uppercase text-[#F4F4F5]">
                {community.category}
              </span>
              <h1 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-white">
                {community.name}
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-[#D4D4D8]">{community.description}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-[#FFFFFF]" /> {community.membersCount.toLocaleString()} miembros
                </span>
                <span>{community.postsCount} publicaciones</span>
              </div>
            </div>

            <Button
              variant={community.isJoined ? 'secondary' : 'primary'}
              onClick={() => toggleJoinCommunity(community.id)}
              icon={community.isJoined ? <Check className="h-4 w-4 text-[#FFFFFF]" /> : <Plus className="h-4 w-4" />}
            >
              {community.isJoined ? 'Abandonar comunidad' : 'Unirse a la comunidad'}
            </Button>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-lg font-bold text-white">Actividad de la comunidad</h2>
            {relatedPosts.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>

          <div className="space-y-4">
            {community.upcomingEvent && (
              <div className="rq-card p-4">
                <h3 className="flex items-center gap-2 font-display text-sm font-bold text-white">
                  <Calendar className="h-4 w-4 text-[#FFFFFF]" /> Próximo evento
                </h3>
                <p className="mt-2 text-xs font-semibold text-white">{community.upcomingEvent.title}</p>
                <p className="mt-1 text-xs text-[#A1A1AA]">{community.upcomingEvent.date}</p>
                <p className="mt-2 text-[11px] text-[#FFFFFF]">
                  {community.upcomingEvent.participants} participantes confirmados
                </p>
              </div>
            )}

            <div className="rq-card p-4">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-white">
                <ShieldCheck className="h-4 w-4 text-[#FFFFFF]" /> Reglas de convivencia
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#D4D4D8] list-disc pl-4">
                {community.rules.map((rule, idx) => (
                  <li key={idx}>{rule}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
};
