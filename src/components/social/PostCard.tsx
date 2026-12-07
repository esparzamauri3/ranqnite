import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Bookmark,
  CheckCircle2,
  Copy,
  Flag,
  Heart,
  MapPin,
  MessageCircle,
  Send,
  Share2,
  Trophy,
  Video,
} from 'lucide-react';
import { useAppData } from '../../contexts/AppDataContext';
import { useToast } from '../../contexts/ToastContext';
import type { Post } from '../../types';
import { formatRelativeTime } from '../../utils/format';
import { Avatar } from '../ui/Avatar';
import { GameBadge } from '../ui/GameBadge';
import { RankBadge } from '../ui/RankBadge';

export const PostCard: React.FC<{ post: Post }> = ({ post }) => {
  const { comments, toggleLikePost, toggleSavePost, votePoll, addComment, submitReport } = useAppData();
  const { showToast } = useToast();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');

  const postComments = comments.filter((c) => c.postId === post.id);
  const totalPollVotes = post.pollOptions?.reduce((acc, o) => acc + o.votes, 0) ?? 0;

  const handleCopyMap = () => {
    if (!post.mapCode) return;
    navigator.clipboard?.writeText(post.mapCode);
    showToast(`Código ${post.mapCode} copiado al portapapeles.`, 'success');
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(`${window.location.origin}/feed`);
    showToast('Enlace de publicación copiado.', 'info');
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, commentText);
    setCommentText('');
  };

  return (
    <article className="rq-card p-5 transition-colors hover:border-[#2E3548]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Link to={`/profile/${post.author.username}`}>
            <Avatar src={post.author.avatarUrl} name={post.author.displayName} size="md" />
          </Link>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <Link
                to={`/profile/${post.author.username}`}
                className="font-display text-sm font-bold text-white hover:text-[#B8FF2E] transition-colors truncate"
              >
                {post.author.displayName}
              </Link>
              {post.author.isVerified && <CheckCircle2 className="h-3.5 w-3.5 text-[#B8FF2E]" />}
              <RankBadge tier={post.author.rankTier} level={post.author.level} size="sm" />
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[#7B839B]">
              <span>@{post.author.username} • {formatRelativeTime(post.createdAt)}</span>
              <Link to={`/games/${post.gameSlug}`}>
                <GameBadge gameSlug={post.gameSlug} gameName={post.gameName} size="xs" />
              </Link>
            </div>
          </div>
        </div>

        <button
          onClick={() => submitReport('post', post.id, `Post de @${post.author.username}`, 'Contenido reportado por usuario')}
          className="rounded-lg p-1.5 text-[#6B7287] hover:bg-[#1C202B] hover:text-rose-400 transition-colors cursor-pointer"
          title="Reportar publicación"
        >
          <Flag className="h-3.5 w-3.5" />
        </button>
      </div>

      <p className="mt-3.5 text-sm leading-relaxed text-[#E2E8F0] whitespace-pre-line">{post.content}</p>

      {/* Match Summary */}
      {post.matchSummary && (
        <div className="mt-3.5 flex flex-wrap items-center gap-4 rounded-xl border border-[#B8FF2E]/25 bg-[#B8FF2E]/8 px-4 py-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#B8FF2E]">
            <Trophy className="h-4 w-4" />
            <span>{post.matchSummary.placement}</span>
          </div>
          <span className="text-xs text-[#CBD5E1]">{post.matchSummary.eliminations} Eliminaciones</span>
          <span className="text-xs text-[#8E96AD]">{post.matchSummary.mode}</span>
        </div>
      )}

      {/* Map Card */}
      {post.mapCode && (
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#7C5CFF]/30 bg-[#7C5CFF]/10 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 text-[#A78BFA]" />
            <div>
              <p className="text-xs font-semibold text-white">{post.mapName || 'Mapa Creativo'}</p>
              <p className="font-mono text-xs text-[#C4B5FD]">{post.mapCode}</p>
            </div>
          </div>
          <button
            onClick={handleCopyMap}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#7C5CFF]/40 bg-[#181B23] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#222634] cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5 text-[#B8FF2E]" /> Copiar código
          </button>
        </div>
      )}

      {/* Clip Preview */}
      {post.type === 'clip' && (
        <div className="mt-3.5 flex items-center justify-between rounded-xl border border-[#232836] bg-gradient-to-r from-[#161A24] to-[#1A1528] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B8FF2E]/15 text-[#B8FF2E]">
              <Video className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Clip destacado de {post.gameName}</p>
              <p className="text-[11px] text-[#8E96AD]">Disponible en la sección Clips</p>
            </div>
          </div>
          <Link
            to="/clips"
            className="rounded-lg border border-[#2A3040] bg-[#12141A] px-3 py-1.5 text-xs font-medium text-[#B8FF2E] hover:bg-[#1C202B]"
          >
            Ver clip
          </Link>
        </div>
      )}

      {/* Poll */}
      {post.pollOptions && (
        <div className="mt-3.5 space-y-2">
          {post.pollOptions.map((opt) => {
            const pct = totalPollVotes > 0 ? Math.round((opt.votes / totalPollVotes) * 100) : 0;
            return (
              <button
                key={opt.id}
                onClick={() => votePoll(post.id, opt.id)}
                className="relative w-full overflow-hidden rounded-xl border border-[#232836] bg-[#0D0F14] px-3.5 py-2.5 text-left hover:border-[#32384A] cursor-pointer"
              >
                <div
                  className="absolute inset-y-0 left-0 bg-[#7C5CFF]/20 transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
                <div className="relative flex items-center justify-between text-xs">
                  <span className="font-medium text-white">{opt.label}</span>
                  <span className="font-mono text-[#9CA3B8]">{pct}%</span>
                </div>
              </button>
            );
          })}
          <p className="text-[11px] text-[#7B839B]">{totalPollVotes} votos totales</p>
        </div>
      )}

      {/* Actions */}
      <div className="mt-4 flex items-center justify-between border-t border-[#232836] pt-3 text-xs text-[#8E96AD]">
        <div className="flex items-center gap-4">
          <motion.button
            whileTap={{ scale: 1.2 }}
            onClick={() => toggleLikePost(post.id)}
            className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              post.isLiked ? 'text-rose-400 font-semibold' : 'hover:text-white'
            }`}
          >
            <Heart className={`h-4 w-4 ${post.isLiked ? 'fill-rose-400' : ''}`} />
            <span>{post.likesCount}</span>
          </motion.button>

          <button
            onClick={() => setShowComments((v) => !v)}
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{post.commentsCount}</span>
          </button>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
          >
            <Share2 className="h-4 w-4" />
            <span>{post.sharesCount}</span>
          </button>
        </div>

        <button
          onClick={() => toggleSavePost(post.id)}
          className={`inline-flex items-center gap-1 transition-colors cursor-pointer ${
            post.isSaved ? 'text-[#B8FF2E]' : 'hover:text-white'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${post.isSaved ? 'fill-[#B8FF2E]' : ''}`} />
          <span>{post.isSaved ? 'Guardado' : 'Guardar'}</span>
        </button>
      </div>

      {/* Comments Drawer */}
      {showComments && (
        <div className="mt-4 border-t border-[#232836] pt-3.5 space-y-3">
          {postComments.map((c) => (
            <div key={c.id} className="flex items-start gap-2.5 rounded-xl bg-[#0D0F14] p-2.5">
              <Avatar src={c.author.avatarUrl} name={c.author.displayName} size="xs" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-white">{c.author.displayName}</span>
                  <span className="text-[10px] text-[#7B839B]">{formatRelativeTime(c.createdAt)}</span>
                </div>
                <p className="mt-0.5 text-xs text-[#CBD5E1]">{c.content}</p>
              </div>
            </div>
          ))}

          <form onSubmit={handleAddComment} className="flex gap-2">
            <input
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Escribe un comentario..."
              className="h-9 flex-1 rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-xs text-white focus:border-[#B8FF2E]/60 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-9 items-center justify-center rounded-xl bg-[#B8FF2E] px-3 text-[#0A0B0E] hover:bg-[#C6FF52] cursor-pointer"
              aria-label="Enviar comentario"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </article>
  );
};
