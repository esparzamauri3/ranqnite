import React, { useMemo, useState } from 'react';
import { Flame, Plus } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { AppShell } from '../components/layout/AppShell';
import { CreatePostModal } from '../components/social/CreatePostModal';
import { PostCard } from '../components/social/PostCard';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';

type FeedTab = 'for_you' | 'following' | 'recent' | 'clips' | 'maps';

export const FeedPage: React.FC = () => {
  const { posts, followingIds } = useAppData();
  const [activeTab, setActiveTab] = useState<FeedTab>('for_you');
  const [modalOpen, setModalOpen] = useState(false);

  const filteredPosts = useMemo(() => {
    switch (activeTab) {
      case 'following':
        return posts.filter((p) => followingIds.includes(p.authorId));
      case 'clips':
        return posts.filter((p) => p.type === 'clip');
      case 'maps':
        return posts.filter((p) => p.type === 'map');
      case 'recent':
      case 'for_you':
      default:
        return posts;
    }
  }, [activeTab, followingIds, posts]);

  const tabs: { id: FeedTab; label: string }[] = [
    { id: 'for_you', label: 'Para ti' },
    { id: 'following', label: 'Siguiendo' },
    { id: 'recent', label: 'Recientes' },
    { id: 'clips', label: 'Clips' },
    { id: 'maps', label: 'Mapas' },
  ];

  return (
    <AppShell>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Feed Social</h1>
            <p className="text-xs text-[#9CA3B8]">Clips, mapas, resultados de partidas y conversaciones de la comunidad.</p>
          </div>
          <Button variant="primary" icon={<Plus className="h-4 w-4" />} onClick={() => setModalOpen(true)}>
            Nueva publicación
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-[#232836] pb-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#B8FF2E] text-[#0A0B0E] font-semibold'
                  : 'bg-[#12141A] text-[#A5ADBE] border border-[#232836] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredPosts.length === 0 ? (
            <EmptyState
              icon={<Flame className="h-7 w-7" />}
              title="No tienes publicaciones todavía"
              description="Todavía no hay publicaciones en esta categoría. Comparte una estrategia, clip o mapa con la comunidad."
              action={
                <Button variant="primary" size="sm" icon={<Plus className="h-4 w-4" />} onClick={() => setModalOpen(true)}>
                  Publicar ahora
                </Button>
              }
            />
          ) : (
            filteredPosts.map((post) => <PostCard key={post.id} post={post} />)
          )}
        </div>
      </div>

      <CreatePostModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </AppShell>
  );
};
