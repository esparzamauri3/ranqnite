import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Ban, Flag, Image as ImageIcon, Send } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useAppData } from '../contexts/AppDataContext';
import { formatRelativeTime } from '../utils/format';
import { AppShell } from '../components/layout/AppShell';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';

export const MessagesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { currentProfile } = useAuth();
  const { conversations, messagesByConv, sendMessage, blockUser, submitReport } = useAppData();

  const initialConv = searchParams.get('conv') ?? conversations[0]?.id ?? '';
  const [activeConvId, setActiveConvId] = useState(initialConv);
  const [draft, setDraft] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [showImageInput, setShowImageInput] = useState(false);

  const activeConv = conversations.find((c) => c.id === activeConvId) ?? conversations[0];
  const messages = activeConv ? messagesByConv[activeConv.id] ?? [] : [];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConv || activeConv.isBlocked) return;
    if (!draft.trim() && !imageUrl.trim()) return;
    sendMessage(activeConv.id, draft, imageUrl.trim() || undefined);
    setDraft('');
    setImageUrl('');
    setShowImageInput(false);
  };

  return (
    <AppShell hideRightRail>
      <div className="rq-card overflow-hidden grid md:grid-cols-3 min-h-[72vh]">
        {/* Conversations Sidebar */}
        <div className="border-b md:border-b-0 md:border-r border-[#232836] bg-[#0D0F14]">
          <div className="border-b border-[#232836] p-4">
            <h1 className="font-display text-lg font-bold text-white">Mensajes</h1>
            <p className="text-[11px] text-[#8E96AD]">Chat privado con tu escuadrón y amigos</p>
          </div>
          <div className="divide-y divide-[#232836]">
            {conversations.length === 0 ? (
              <div className="p-6 text-center text-xs text-[#7B839B]">
                No hay conversaciones disponibles. Inicia un chat desde el perfil de un jugador.
              </div>
            ) : (
            conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setActiveConvId(conv.id)}
                className={`w-full p-3.5 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  activeConv?.id === conv.id ? 'bg-[#181B23]' : 'hover:bg-[#141720]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar name={conv.participant.displayName} size="sm" status={conv.participant.availability} />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-white">{conv.participant.displayName}</p>
                    <p className="truncate text-[11px] text-[#8E96AD]">{conv.lastMessage}</p>
                  </div>
                </div>
                {conv.unreadCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B8FF2E] px-1.5 text-[10px] font-bold text-[#0A0B0E]">
                    {conv.unreadCount}
                  </span>
                )}
              </button>
            ))
            )}
          </div>
        </div>

        {/* Active Chat */}
        <div className="md:col-span-2 flex flex-col justify-between bg-[#12141A]">
          {activeConv ? (
            <>
              <div className="flex items-center justify-between border-b border-[#232836] px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <Avatar name={activeConv.participant.displayName} size="sm" status={activeConv.participant.availability} />
                  <div>
                    <p className="text-sm font-bold text-white">{activeConv.participant.displayName}</p>
                    <p className="text-[11px] text-[#8E96AD]">@{activeConv.participant.username}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => blockUser(activeConv.participant.id)}
                    icon={<Ban className="h-3.5 w-3.5 text-rose-400" />}
                    title="Bloquear usuario"
                  >
                    Bloquear
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      submitReport('message', activeConv.id, `Chat con @${activeConv.participant.username}`, 'Mensaje reportado')
                    }
                    icon={<Flag className="h-3.5 w-3.5 text-amber-400" />}
                    title="Denunciar conversación"
                  />
                </div>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-5 max-h-[52vh]">
                {messages.map((m) => {
                  const isMine = m.senderId === currentProfile?.id;
                  return (
                    <div key={m.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-xs ${
                          isMine
                            ? 'bg-[#B8FF2E] text-[#0A0B0E] font-medium'
                            : 'bg-[#181B23] text-[#E2E8F0] border border-[#232836]'
                        }`}
                      >
                        <p>{m.content}</p>
                        {m.imageUrl && (
                          <img src={m.imageUrl} alt="Adjunto" className="mt-2 max-h-48 rounded-lg object-cover" />
                        )}
                        <p className={`mt-1 text-[10px] ${isMine ? 'text-[#0A0B0E]/70' : 'text-[#7B839B]'}`}>
                          {formatRelativeTime(m.createdAt)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {activeConv.isBlocked ? (
                <div className="border-t border-[#232836] p-4 text-center text-xs text-rose-300">
                  Has bloqueado a este usuario. No puedes enviar ni recibir mensajes en esta conversación.
                </div>
              ) : (
                <form onSubmit={handleSend} className="border-t border-[#232836] p-3.5 space-y-2">
                  {showImageInput && (
                    <input
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="URL de imagen (opcional)"
                      className="h-9 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-xs text-white"
                    />
                  )}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowImageInput((v) => !v)}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#232836] bg-[#0D0F14] text-[#8E96AD] hover:text-white cursor-pointer"
                      title="Adjuntar imagen"
                    >
                      <ImageIcon className="h-4 w-4" />
                    </button>
                    <input
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder="Escribe un mensaje..."
                      className="h-10 flex-1 rounded-xl border border-[#232836] bg-[#0D0F14] px-3.5 text-sm text-white focus:border-[#B8FF2E]/60 focus:outline-none"
                    />
                    <Button type="submit" variant="primary" icon={<Send className="h-4 w-4" />}>
                      Enviar
                    </Button>
                  </div>
                </form>
              )}
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center text-sm text-[#8E96AD]">
              Selecciona una conversación para chatear.
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
};
