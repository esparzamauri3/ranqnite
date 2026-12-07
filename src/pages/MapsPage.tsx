import React, { useState } from 'react';
import { Copy, MapPin, Plus, Star } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { useToast } from '../contexts/ToastContext';
import { AppShell } from '../components/layout/AppShell';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { GameBadge } from '../components/ui/GameBadge';
import { Modal } from '../components/ui/Modal';

export const MapsPage: React.FC = () => {
  const { maps, games, createMap } = useAppData();
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);

  const [gameSlug, setGameSlug] = useState('fortnite');
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [tagsRaw, setTagsRaw] = useState('Practice, 1v1');

  const handleCopy = (mapCode: string) => {
    navigator.clipboard?.writeText(mapCode);
    showToast(`Código ${mapCode} copiado al portapapeles.`, 'success');
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !code.trim()) return;
    createMap({
      gameSlug,
      name: name.trim(),
      code: code.trim(),
      description: description.trim(),
      tags: tagsRaw.split(',').map((t) => t.trim()).filter(Boolean),
    });
    setName('');
    setCode('');
    setDescription('');
    setModalOpen(false);
  };

  return (
    <AppShell>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Mapas y Códigos Creativos</h1>
            <p className="text-xs text-[#9CA3B8]">
              Descubre islas de Fortnite y mapas comunitarios valorados por jugadores.
            </p>
          </div>
          <Button variant="primary" icon={<Plus className="h-4 w-4" />} onClick={() => setModalOpen(true)}>
            Compartir mapa
          </Button>
        </div>

        {maps.length === 0 ? (
          <EmptyState
            icon={<MapPin className="h-7 w-7" />}
            title="Todavía no hay mapas publicados"
            description="Comparte el código de tu isla creativa de Fortnite u otros juegos compatibles para que la comunidad la pruebe."
            action={
              <Button variant="primary" size="sm" icon={<Plus className="h-4 w-4" />} onClick={() => setModalOpen(true)}>
                Compartir mapa
              </Button>
            }
          />
        ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {maps.map((m) => (
            <div key={m.id} className="rq-card overflow-hidden flex flex-col justify-between">
              <div>
                <div className={`h-28 bg-gradient-to-br ${m.coverGradient} p-4 flex items-start justify-between border-b border-[#232836]`}>
                  <GameBadge gameSlug={m.gameSlug} gameName={m.gameName} size="xs" />
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
                    <Star className="h-3 w-3 fill-amber-300" /> {m.rating.toFixed(1)}
                  </span>
                </div>
                <div className="p-4">
                  <h2 className="font-display text-base font-bold text-white">{m.name}</h2>
                  <p className="mt-1 text-xs text-[#8E96AD]">Por @{m.creator.username}</p>
                  <p className="mt-2 text-xs text-[#CBD5E1] line-clamp-2">{m.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {m.tags.map((tag) => (
                      <span key={tag} className="rounded-md border border-[#232836] bg-[#161922] px-2 py-0.5 text-[10px] text-[#9CA3B8]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#232836] px-4 py-3">
                <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[#B8FF2E]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{m.code}</span>
                </div>
                <Button variant="secondary" size="sm" onClick={() => handleCopy(m.code)} icon={<Copy className="h-3.5 w-3.5" />}>
                  Copiar
                </Button>
              </div>
            </div>
          ))}
        </div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Compartir mapa creativo" subtitle="Publica tu isla o mapa de práctica para la comunidad (+50 XP)">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1] mb-1">Videojuego</label>
              <select value={gameSlug} onChange={(e) => setGameSlug(e.target.value)} className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white">
                {games.filter((g) => g.supportsCreativeMaps).map((g) => (
                  <option key={g.id} value={g.slug}>{g.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1] mb-1">Código del mapa *</label>
              <input required value={code} onChange={(e) => setCode(e.target.value)} placeholder="4829-1034-9912" className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 font-mono text-sm text-white" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#CBD5E1] mb-1">Nombre del mapa *</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="ej. Vortex Aim & Piece Control" className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white" />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#CBD5E1] mb-1">Etiquetas (separadas por coma)</label>
            <input value={tagsRaw} onChange={(e) => setTagsRaw(e.target.value)} className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white" />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#CBD5E1] mb-1">Descripción</label>
            <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full rounded-xl border border-[#232836] bg-[#0D0F14] p-3 text-sm text-white" />
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancelar</Button>
            <Button type="submit" variant="primary">Publicar mapa</Button>
          </div>
        </form>
      </Modal>
    </AppShell>
  );
};
