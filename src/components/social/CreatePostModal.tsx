import React, { useState } from 'react';
import { useAppData } from '../../contexts/AppDataContext';
import type { PostType } from '../../types';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

interface CreatePostModalProps {
  open: boolean;
  onClose: () => void;
}

export const CreatePostModal: React.FC<CreatePostModalProps> = ({ open, onClose }) => {
  const { games, createPost } = useAppData();
  const [type, setType] = useState<PostType>('text');
  const [gameId, setGameId] = useState(games[0]?.id ?? 'game-fortnite');
  const [content, setContent] = useState('');
  const [mapName, setMapName] = useState('');
  const [mapCode, setMapCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    createPost({
      type,
      gameId,
      content: content.trim(),
      mapName: type === 'map' ? mapName.trim() : undefined,
      mapCode: type === 'map' ? mapCode.trim() : undefined,
    });
    setContent('');
    setMapName('');
    setMapCode('');
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Nueva publicación" subtitle="Comparte jugadas, mapas o novedades con la comunidad">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">Tipo de publicación</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as PostType)}
              className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white"
            >
              <option value="text">Publicación / Estrategia</option>
              <option value="clip">Clip de videojuego</option>
              <option value="map">Mapa / Código creativo</option>
              <option value="match_result">Resultado de partida</option>
              <option value="question">Pregunta a la comunidad</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">Videojuego</label>
            <select
              value={gameId}
              onChange={(e) => setGameId(e.target.value)}
              className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white"
            >
              {games.map((g) => (
                <option key={g.id} value={g.id}>{g.name}</option>
              ))}
            </select>
          </div>
        </div>

        {type === 'map' && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">Nombre del mapa</label>
              <input
                value={mapName}
                onChange={(e) => setMapName(e.target.value)}
                placeholder="ej. Box Fight Arena Pro"
                className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">Código del mapa</label>
              <input
                value={mapCode}
                onChange={(e) => setMapCode(e.target.value)}
                placeholder="ej. 4829-1034-9912"
                className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 font-mono text-sm text-white"
              />
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">Contenido</label>
          <textarea
            rows={4}
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="¿Qué quieres compartir hoy con tu comunidad?"
            className="w-full rounded-xl border border-[#232836] bg-[#0D0F14] p-3 text-sm text-white focus:border-[#B8FF2E]/60 focus:outline-none"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button type="submit" variant="primary">Publicar</Button>
        </div>
      </form>
    </Modal>
  );
};
