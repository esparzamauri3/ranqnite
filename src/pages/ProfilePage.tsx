import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Ban,
  Check,
  CheckCircle2,
  Flag,
  Gamepad2,
  Globe,
  MessageSquare,
  Mic,
  Share2,
  Shield,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useAppData } from '../contexts/AppDataContext';
import { useToast } from '../contexts/ToastContext';
import { AppShell } from '../components/layout/AppShell';
import { PostCard } from '../components/social/PostCard';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { GameBadge } from '../components/ui/GameBadge';
import { RankBadge, RankProgressCard } from '../components/ui/RankBadge';

export const ProfilePage: React.FC = () => {
  const { username } = useParams<{ username?: string }>();
  const navigate = useNavigate();
  const { currentProfile } = useAuth();
  const {
    profiles,
    posts,
    friendIds,
    followingIds,
    sendFriendRequest,
    toggleFollowUser,
    startConversationWith,
    blockUser,
    submitReport,
  } = useAppData();
  const { showToast } = useToast();
  const [tab, setTab] = useState<'posts' | 'games' | 'badges'>('posts');

  const profile = username
    ? profiles.find((p) => p.username === username)
    : currentProfile;

  if (!profile) {
    return (
      <AppShell>
        <EmptyState
          icon={<Shield className="h-7 w-7" />}
          title="Perfil no encontrado"
          description="Este jugador aún no ha completado su perfil en Ranqnite."
        />
      </AppShell>
    );
  }

  const isOwnProfile = currentProfile?.id === profile.id;
  const isFriend = friendIds.includes(profile.id);
  const isFollowing = followingIds.includes(profile.id);
  const userPosts = posts.filter((p) => p.authorId === profile.id);

  const canSeeRegion =
    isOwnProfile ||
    profile.privacyRegion === 'public' ||
    (profile.privacyRegion === 'friends' && isFriend);

  const canSeeStats =
    isOwnProfile ||
    profile.privacyStats === 'public' ||
    (profile.privacyStats === 'friends' && isFriend);

  const handleShare = () => {
    navigator.clipboard?.writeText(`${window.location.origin}/profile/${profile.username}`);
    showToast('Enlace del perfil copiado.', 'success');
  };

  return (
    <AppShell>
      <div className="space-y-5">
        {/* Profile Header Card */}
        <div className="rq-card overflow-hidden">
          <div className="h-28 bg-gradient-to-r from-[#1E2433] via-[#171A24] to-[#23193A] border-b border-[#232836]" />
          <div className="p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-14">
              <div className="flex items-end gap-4">
                <Avatar src={profile.avatarUrl} name={profile.displayName} size="xl" status={profile.availability} className="ring-4 ring-[#12141A] rounded-full" />
                <div className="pb-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-display text-2xl font-extrabold text-white">{profile.displayName}</h1>
                    {profile.isVerified && <CheckCircle2 className="h-5 w-5 text-[#B8FF2E]" />}
                    <RankBadge tier={profile.rankTier} level={profile.level} size="md" />
                  </div>
                  <p className="text-xs text-[#8E96AD]">
                    @{profile.username} • {canSeeRegion ? profile.region : 'Región privada'} • Reputación {profile.reputationScore}%
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {isOwnProfile ? (
                  <Link to="/settings">
                    <Button variant="secondary" size="sm">Editar perfil y privacidad</Button>
                  </Link>
                ) : (
                  <>
                    <Button
                      variant={isFriend ? 'secondary' : 'primary'}
                      size="sm"
                      onClick={() => sendFriendRequest(profile.id)}
                      icon={isFriend ? <Check className="h-3.5 w-3.5 text-[#B8FF2E]" /> : <UserPlus className="h-3.5 w-3.5" />}
                    >
                      {isFriend ? 'Amigos' : 'Agregar amigo'}
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => toggleFollowUser(profile.id)}
                      icon={<UserCheck className="h-3.5 w-3.5" />}
                    >
                      {isFollowing ? 'Siguiendo' : 'Seguir'}
                    </Button>
                    <Button
                      variant="violet"
                      size="sm"
                      icon={<MessageSquare className="h-3.5 w-3.5" />}
                      onClick={async () => {
                        const convId = await startConversationWith(profile.id);
                        navigate(`/messages?conv=${convId}`);
                      }}
                    >
                      Mensaje / Invitar
                    </Button>
                  </>
                )}
                <Button variant="ghost" size="sm" onClick={handleShare} icon={<Share2 className="h-3.5 w-3.5" />} />
                {!isOwnProfile && (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => blockUser(profile.id)}
                      icon={<Ban className="h-3.5 w-3.5 text-rose-400" />}
                      title="Bloquear usuario"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => submitReport('user', profile.id, `@${profile.username}`, 'Perfil reportado por usuario')}
                      icon={<Flag className="h-3.5 w-3.5 text-amber-400" />}
                      title="Reportar perfil"
                    />
                  </>
                )}
              </div>
            </div>

            {profile.bio && <p className="mt-4 text-sm text-[#CBD5E1] max-w-2xl">{profile.bio}</p>}

            {/* Quick metadata */}
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#9CA3B8]">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#232836] bg-[#161922] px-3 py-1">
                <Globe className="h-3.5 w-3.5 text-[#38BDF8]" /> Idiomas: {profile.languages.join(', ').toUpperCase()}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#232836] bg-[#161922] px-3 py-1">
                <Gamepad2 className="h-3.5 w-3.5 text-[#B8FF2E]" /> {profile.platforms.join(', ')}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#232836] bg-[#161922] px-3 py-1">
                <Mic className="h-3.5 w-3.5 text-[#7C5CFF]" /> {profile.micPreference === 'always' ? 'Usa micrófono' : 'Mic opcional'}
              </span>
            </div>

            {/* Social Stats */}
            {canSeeStats ? (
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-3 border-t border-[#232836] pt-4 text-center">
                <div>
                  <p className="font-mono text-lg font-bold text-white">{profile.xp.toLocaleString()}</p>
                  <p className="text-[11px] text-[#8E96AD]">Puntos XP</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-bold text-white">{profile.friendsCount}</p>
                  <p className="text-[11px] text-[#8E96AD]">Amigos</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-bold text-white">{profile.followersCount}</p>
                  <p className="text-[11px] text-[#8E96AD]">Seguidores</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-bold text-white">{profile.clipsCount}</p>
                  <p className="text-[11px] text-[#8E96AD]">Clips</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-bold text-white">{profile.mapsCount}</p>
                  <p className="text-[11px] text-[#8E96AD]">Mapas</p>
                </div>
              </div>
            ) : (
              <p className="mt-4 text-xs text-[#7B839B] italic">Estadísticas visibles solo para amigos.</p>
            )}
          </div>
        </div>

        <RankProgressCard xp={profile.xp} />

        {/* Profile Tabs */}
        <div className="flex gap-2 border-b border-[#232836] pb-3">
          {[
            { id: 'posts', label: `Publicaciones (${userPosts.length})` },
            { id: 'games', label: `Juegos y Rangos (${profile.games.length})` },
            { id: 'badges', label: `Insignias (${profile.badges.length})` },
          ].map((tItem) => (
            <button
              key={tItem.id}
              onClick={() => setTab(tItem.id as typeof tab)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                tab === tItem.id
                  ? 'bg-[#B8FF2E] text-[#0A0B0E] font-semibold'
                  : 'bg-[#12141A] text-[#A5ADBE] border border-[#232836] hover:text-white'
              }`}
            >
              {tItem.label}
            </button>
          ))}
        </div>

        {tab === 'posts' && (
          <div className="space-y-4">
            {userPosts.length === 0 ? (
              <div className="rq-card p-8 text-center text-xs text-[#8E96AD]">Este jugador aún no tiene publicaciones.</div>
            ) : (
              userPosts.map((p) => <PostCard key={p.id} post={p} />)
            )}
          </div>
        )}

        {tab === 'games' && (
          <div className="grid gap-3 sm:grid-cols-2">
            {profile.games.map((ug) => (
              <Link key={ug.id} to={`/games/${ug.gameSlug}`} className="rq-card p-4 flex items-center justify-between hover:border-[#32384A]">
                <div>
                  <GameBadge gameSlug={ug.gameSlug} gameName={ug.gameName} size="sm" />
                  <p className="mt-1.5 text-xs text-[#8E96AD]">{ug.platform} • {ug.hoursPlayed ?? 0}h jugadas</p>
                </div>
                <span className="rounded-lg border border-[#B8FF2E]/30 bg-[#B8FF2E]/10 px-3 py-1 font-mono text-xs font-semibold text-[#B8FF2E]">
                  {ug.inGameRank}
                </span>
              </Link>
            ))}
          </div>
        )}

        {tab === 'badges' && (
          <div className="grid gap-3 sm:grid-cols-3">
            {profile.badges.map((badge) => (
              <div key={badge} className="rq-card p-4 flex items-center gap-3">
                <Shield className="h-5 w-5 text-[#B8FF2E]" />
                <span className="text-xs font-semibold text-white">{badge}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
};
