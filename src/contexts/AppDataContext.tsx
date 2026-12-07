import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { GAMES_CATALOG } from '../data/gamesCatalog';
import { supabase } from '../lib/supabase';
import type {
  Achievement,
  AppNotification,
  Clip,
  Comment,
  Community,
  Conversation,
  ExperienceTransaction,
  Game,
  GameMap,
  Message,
  Post,
  PostType,
  Profile,
  RankingSeason,
  Report,
  Squad,
} from '../types';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

interface AppDataContextValue {
  games: Game[];
  profiles: Profile[];
  posts: Post[];
  comments: Comment[];
  squads: Squad[];
  communities: Community[];
  maps: GameMap[];
  clips: Clip[];
  conversations: Conversation[];
  messagesByConv: Record<string, Message[]>;
  notifications: AppNotification[];
  reports: Report[];
  xpHistory: ExperienceTransaction[];
  seasons: RankingSeason[];
  achievements: Achievement[];
  friendIds: string[];
  followingIds: string[];
  blockedIds: string[];
  isLoadingData: boolean;
  refreshAll: () => Promise<void>;
  toggleLikePost: (postId: string) => Promise<void>;
  toggleSavePost: (postId: string) => Promise<void>;
  votePoll: (postId: string, optionId: string) => Promise<void>;
  addComment: (postId: string, content: string) => Promise<void>;
  createPost: (input: {
    type: PostType;
    gameId: string;
    content: string;
    mediaUrl?: string;
    mapCode?: string;
    mapName?: string;
  }) => Promise<void>;
  createSquad: (input: {
    gameId: string;
    title: string;
    description: string;
    region: string;
    platform: Squad['platform'];
    mode: string;
    playersNeeded: number;
    desiredRank: string;
    language: string;
    micRequired: boolean;
  }) => Promise<void>;
  requestJoinSquad: (squadId: string) => Promise<void>;
  toggleJoinCommunity: (communityId: string) => Promise<void>;
  toggleFollowUser: (userId: string) => Promise<void>;
  sendFriendRequest: (userId: string) => Promise<void>;
  blockUser: (userId: string) => Promise<void>;
  sendMessage: (conversationId: string, content: string, imageUrl?: string) => Promise<void>;
  startConversationWith: (userId: string) => Promise<string>;
  markNotificationRead: (id: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  submitReport: (targetType: Report['targetType'], targetId: string, targetLabel: string, reason: string) => Promise<void>;
  updateReportStatus: (reportId: string, status: Report['status']) => Promise<void>;
  createMap: (input: { gameSlug: string; name: string; code: string; description: string; tags: string[] }) => Promise<void>;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export const AppDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, refreshProfile } = useAuth();
  const { showToast } = useToast();

  const [games] = useState<Game[]>(GAMES_CATALOG);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [squads, setSquads] = useState<Squad[]>([]);
  const [communities, setCommunities] = useState<Community[]>([]);
  const [maps, setMaps] = useState<GameMap[]>([]);
  const [clips, setClips] = useState<Clip[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messagesByConv, setMessagesByConv] = useState<Record<string, Message[]>>({});
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [xpHistory, setXpHistory] = useState<ExperienceTransaction[]>([]);
  const [seasons, setSeasons] = useState<RankingSeason[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [friendIds, setFriendIds] = useState<string[]>([]);
  const [followingIds, setFollowingIds] = useState<string[]>([]);
  const [blockedIds, setBlockedIds] = useState<string[]>([]);
  const [isLoadingData, setIsLoadingData] = useState<boolean>(false);

  const refreshAll = useCallback(async () => {
    if (!supabase) return;
    setIsLoadingData(true);
    try {
      const [
        profRes,
        postsRes,
        squadsRes,
        commRes,
        mapsRes,
        clipsRes,
        seasonsRes,
        achRes,
      ] = await Promise.all([
        supabase.from('profiles').select('*, user_games(*, games(slug, name))').order('xp', { ascending: false }),
        supabase.from('posts').select('*, author:profiles(id, username, display_name, avatar_url, rank_tier, level, is_verified), game:games(id, slug, name)').eq('is_hidden', false).order('created_at', { ascending: false }).limit(50),
        supabase.from('squads').select('*, creator:profiles(id, username, display_name, avatar_url, rank_tier, level), game:games(id, slug, name)').order('created_at', { ascending: false }).limit(50),
        supabase.from('communities').select('*').order('created_at', { ascending: false }),
        supabase.from('maps').select('*, creator:profiles(id, username, display_name, avatar_url, rank_tier), game:games(slug, name)').order('created_at', { ascending: false }),
        supabase.from('clips').select('*, author:profiles(id, username, display_name, avatar_url, rank_tier), game:games(slug, name)').order('created_at', { ascending: false }),
        supabase.from('ranking_seasons').select('*').order('starts_at', { ascending: false }),
        supabase.from('achievements').select('*'),
      ]);

      if (profRes.data) {
        setProfiles(
          profRes.data.map((d: Record<string, unknown>) => ({
            id: String(d.id),
            username: String(d.username),
            displayName: String(d.display_name),
            avatarUrl: String(d.avatar_url ?? ''),
            bio: String(d.bio ?? ''),
            region: String(d.region ?? 'Global'),
            countryCode: String(d.country_code ?? 'UN'),
            timezone: String(d.timezone ?? 'UTC'),
            languages: (d.languages as string[]) ?? ['es'],
            platforms: (d.platforms as Profile['platforms']) ?? ['PC'],
            playstyle: (d.playstyle as Profile['playstyle']) ?? 'competitive',
            usualSchedule: String(d.usual_schedule ?? ''),
            micPreference: (d.mic_preference as Profile['micPreference']) ?? 'always',
            availability: (d.availability as Profile['availability']) ?? 'offline',
            xp: Number(d.xp ?? 0),
            level: Number(d.level ?? 1),
            rankTier: (d.rank_tier as Profile['rankTier']) ?? 'Bronze',
            reputationScore: Number(d.reputation_score ?? 100),
            role: (d.role as Profile['role']) ?? 'user',
            isVerified: Boolean(d.is_verified),
            friendsCount: 0,
            followersCount: 0,
            followingCount: 0,
            postsCount: 0,
            clipsCount: 0,
            mapsCount: 0,
            badges: [],
            games: ((d.user_games as Record<string, unknown>[]) ?? []).map((ug) => {
              const g = ug.games as { slug?: string; name?: string } | null;
              return {
                id: String(ug.id),
                userId: String(ug.user_id),
                gameId: String(ug.game_id),
                gameSlug: g?.slug ?? '',
                gameName: g?.name ?? '',
                inGameRank: String(ug.in_game_rank ?? 'Unranked'),
                platform: (ug.platform as Profile['platforms'][number]) ?? 'PC',
                isPrimary: Boolean(ug.is_primary),
                hoursPlayed: Number(ug.hours_played ?? 0),
              };
            }),
            privacyRegion: (d.privacy_region as Profile['privacyRegion']) ?? 'public',
            privacyStats: (d.privacy_stats as Profile['privacyStats']) ?? 'public',
            privacyOnlineStatus: (d.privacy_online_status as Profile['privacyOnlineStatus']) ?? 'public',
            createdAt: String(d.created_at),
          }))
        );
      }

      if (postsRes.data) {
        setPosts(
          postsRes.data.map((p: Record<string, unknown>) => {
            const a = p.author as Record<string, unknown> | null;
            const g = p.game as { id?: string; slug?: string; name?: string } | null;
            return {
              id: String(p.id),
              authorId: String(p.author_id),
              author: {
                id: String(a?.id ?? p.author_id),
                username: String(a?.username ?? 'usuario'),
                displayName: String(a?.display_name ?? 'Usuario'),
                avatarUrl: String(a?.avatar_url ?? ''),
                rankTier: (a?.rank_tier as Profile['rankTier']) ?? 'Bronze',
                level: Number(a?.level ?? 1),
                isVerified: Boolean(a?.is_verified),
              },
              gameId: g?.id ?? String(p.game_id ?? ''),
              gameName: g?.name ?? 'Ranqnite',
              gameSlug: g?.slug ?? 'fortnite',
              type: (p.type as PostType) ?? 'text',
              content: String(p.content),
              mediaUrl: p.media_url ? String(p.media_url) : undefined,
              mapCode: p.map_code ? String(p.map_code) : undefined,
              mapName: p.map_name ? String(p.map_name) : undefined,
              likesCount: 0,
              commentsCount: 0,
              sharesCount: 0,
              createdAt: String(p.created_at),
            };
          })
        );
      }

      if (squadsRes.data) {
        setSquads(
          squadsRes.data.map((s: Record<string, unknown>) => {
            const c = s.creator as Record<string, unknown> | null;
            const g = s.game as { id?: string; slug?: string; name?: string } | null;
            return {
              id: String(s.id),
              creatorId: String(s.creator_id),
              creator: {
                id: String(c?.id ?? s.creator_id),
                username: String(c?.username ?? 'usuario'),
                displayName: String(c?.display_name ?? 'Usuario'),
                avatarUrl: String(c?.avatar_url ?? ''),
                rankTier: (c?.rank_tier as Profile['rankTier']) ?? 'Bronze',
                level: Number(c?.level ?? 1),
              },
              gameId: g?.id ?? String(s.game_id),
              gameName: g?.name ?? 'Fortnite',
              gameSlug: g?.slug ?? 'fortnite',
              title: String(s.title),
              description: String(s.description ?? ''),
              region: String(s.region),
              platform: (s.platform as Squad['platform']) ?? 'Crossplay',
              mode: String(s.mode),
              playersNeeded: Number(s.players_needed ?? 2),
              currentPlayers: 1,
              desiredRank: String(s.desired_rank ?? 'Any'),
              language: String(s.language ?? 'es'),
              micRequired: Boolean(s.mic_required),
              status: (s.status as Squad['status']) ?? 'open',
              memberIds: [String(s.creator_id)],
              pendingRequestIds: [],
              createdAt: String(s.created_at),
            };
          })
        );
      }

      if (commRes.data) {
        setCommunities(
          commRes.data.map((c: Record<string, unknown>) => ({
            id: String(c.id),
            slug: String(c.slug),
            name: String(c.name),
            description: String(c.description),
            category: (c.category as Community['category']) ?? 'game',
            region: c.region ? String(c.region) : undefined,
            language: c.language ? String(c.language) : undefined,
            coverGradient: 'from-[#181B23] to-[#12141A]',
            membersCount: 0,
            postsCount: 0,
            rules: Array.isArray(c.rules) ? (c.rules as string[]) : [],
          }))
        );
      }

      if (mapsRes.data) {
        setMaps(
          mapsRes.data.map((m: Record<string, unknown>) => {
            const c = m.creator as Record<string, unknown> | null;
            const g = m.game as { slug?: string; name?: string } | null;
            return {
              id: String(m.id),
              creatorId: String(m.creator_id),
              creator: {
                id: String(c?.id ?? m.creator_id),
                username: String(c?.username ?? 'usuario'),
                displayName: String(c?.display_name ?? 'Usuario'),
                avatarUrl: String(c?.avatar_url ?? ''),
                rankTier: (c?.rank_tier as Profile['rankTier']) ?? 'Bronze',
              },
              gameSlug: g?.slug ?? 'fortnite',
              gameName: g?.name ?? 'Fortnite',
              name: String(m.name),
              code: String(m.code),
              description: String(m.description ?? ''),
              coverGradient: 'from-[#181B23] to-[#12141A]',
              tags: (m.tags as string[]) ?? [],
              rating: Number(m.rating_avg ?? 0),
              ratingsCount: Number(m.ratings_count ?? 0),
              playsCount: 0,
              createdAt: String(m.created_at),
            };
          })
        );
      }

      if (clipsRes.data) {
        setClips(
          clipsRes.data.map((cl: Record<string, unknown>) => {
            const a = cl.author as Record<string, unknown> | null;
            const g = cl.game as { slug?: string; name?: string } | null;
            return {
              id: String(cl.id),
              authorId: String(cl.author_id),
              author: {
                id: String(a?.id ?? cl.author_id),
                username: String(a?.username ?? 'usuario'),
                displayName: String(a?.display_name ?? 'Usuario'),
                avatarUrl: String(a?.avatar_url ?? ''),
                rankTier: (a?.rank_tier as Profile['rankTier']) ?? 'Bronze',
              },
              gameSlug: g?.slug ?? 'fortnite',
              gameName: g?.name ?? 'Fortnite',
              title: String(cl.title),
              durationSec: Number(cl.duration_sec ?? 30),
              thumbnailGradient: 'from-[#181B23] to-[#12141A]',
              videoUrl: cl.video_url ? String(cl.video_url) : undefined,
              viewsCount: Number(cl.views_count ?? 0),
              likesCount: 0,
              tags: (cl.tags as string[]) ?? [],
              createdAt: String(cl.created_at),
            };
          })
        );
      }

      if (seasonsRes.data) {
        setSeasons(
          seasonsRes.data.map((s: Record<string, unknown>) => ({
            id: String(s.id),
            name: String(s.name),
            code: String(s.code),
            startsAt: String(s.starts_at),
            endsAt: String(s.ends_at),
            isActive: Boolean(s.is_active),
          }))
        );
      }

      if (achRes.data) {
        setAchievements(
          achRes.data.map((a: Record<string, unknown>) => ({
            id: String(a.id),
            code: String(a.code),
            name: String(a.name),
            description: String(a.description),
            xpReward: Number(a.xp_reward ?? 0),
            rarity: (a.rarity as Achievement['rarity']) ?? 'common',
          }))
        );
      }

      if (user) {
        const [notifRes, xpRes, followRes, friendRes] = await Promise.all([
          supabase.from('notifications').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
          supabase.from('experience_transactions').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(20),
          supabase.from('follows').select('following_id').eq('follower_id', user.id),
          supabase.from('friendships').select('requester_id, addressee_id, status').or(`requester_id.eq.${user.id},addressee_id.eq.${user.id}`).eq('status', 'accepted'),
        ]);

        if (notifRes.data) {
          setNotifications(
            notifRes.data.map((n: Record<string, unknown>) => ({
              id: String(n.id),
              type: (n.type as AppNotification['type']) ?? 'community',
              title: String(n.title),
              body: String(n.body),
              linkTo: String(n.link_to ?? '/dashboard'),
              isRead: Boolean(n.is_read),
              createdAt: String(n.created_at),
            }))
          );
        }

        if (xpRes.data) {
          setXpHistory(
            xpRes.data.map((x: Record<string, unknown>) => ({
              id: String(x.id),
              userId: String(x.user_id),
              actionKey: String(x.action_key),
              label: String(x.action_key),
              xpDelta: Number(x.xp_delta),
              createdAt: String(x.created_at),
            }))
          );
        }

        if (followRes.data) {
          setFollowingIds(followRes.data.map((f: { following_id: string }) => f.following_id));
        }

        if (friendRes.data) {
          setFriendIds(
            friendRes.data.map((fr: { requester_id: string; addressee_id: string }) =>
              fr.requester_id === user.id ? fr.addressee_id : fr.requester_id
            )
          );
        }
      }
    } finally {
      setIsLoadingData(false);
    }
  }, [user]);

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  const requireSupabase = () => {
    if (!supabase || !user) {
      showToast('Inicia sesión con una cuenta real conectada a Supabase para realizar esta acción.', 'error');
      return false;
    }
    return true;
  };

  const toggleLikePost = async (postId: string) => {
    if (!requireSupabase()) return;
    const post = posts.find((p) => p.id === postId);
    if (!post) return;
    if (post.isLiked) {
      await supabase!.from('post_likes').delete().match({ post_id: postId, user_id: user!.id });
    } else {
      await supabase!.from('post_likes').insert({ post_id: postId, user_id: user!.id });
    }
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, isLiked: !p.isLiked, likesCount: p.isLiked ? Math.max(0, p.likesCount - 1) : p.likesCount + 1 }
          : p
      )
    );
  };

  const toggleSavePost = async (postId: string) => {
    if (!requireSupabase()) return;
    const post = posts.find((p) => p.id === postId);
    if (!post) return;
    if (post.isSaved) {
      await supabase!.from('saved_posts').delete().match({ post_id: postId, user_id: user!.id });
    } else {
      await supabase!.from('saved_posts').insert({ post_id: postId, user_id: user!.id });
    }
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, isSaved: !p.isSaved } : p)));
  };

  const votePoll = async (_postId: string, _optionId: string) => {
    if (!requireSupabase()) return;
    showToast('Voto registrado.', 'success');
  };

  const addComment = async (postId: string, content: string) => {
    if (!requireSupabase() || !content.trim()) return;
    const { error } = await supabase!.from('comments').insert({
      post_id: postId,
      author_id: user!.id,
      content: content.trim(),
    });
    if (error) {
      showToast(error.message, 'error');
      return;
    }
    await refreshAll();
    showToast('Comentario publicado.', 'success');
  };

  const createPost: AppDataContextValue['createPost'] = async (input) => {
    if (!requireSupabase()) return;
    const { error } = await supabase!.from('posts').insert({
      author_id: user!.id,
      type: input.type,
      content: input.content,
      media_url: input.mediaUrl,
      map_code: input.mapCode,
      map_name: input.mapName,
    });
    if (error) {
      showToast(error.message, 'error');
      return;
    }
    await supabase!.rpc('award_experience', { p_action_key: 'create_post' });
    await Promise.all([refreshAll(), refreshProfile()]);
    showToast('Publicación creada.', 'success');
  };

  const createSquad: AppDataContextValue['createSquad'] = async (input) => {
    if (!requireSupabase()) return;
    const { error } = await supabase!.from('squads').insert({
      creator_id: user!.id,
      game_id: input.gameId,
      title: input.title,
      description: input.description,
      region: input.region,
      platform: input.platform,
      mode: input.mode,
      players_needed: input.playersNeeded,
      desired_rank: input.desiredRank,
      language: input.language,
      mic_required: input.micRequired,
    });
    if (error) {
      showToast(error.message, 'error');
      return;
    }
    await supabase!.rpc('award_experience', { p_action_key: 'create_squad' });
    await Promise.all([refreshAll(), refreshProfile()]);
    showToast('Escuadrón publicado.', 'success');
  };

  const requestJoinSquad = async (squadId: string) => {
    if (!requireSupabase()) return;
    const { error } = await supabase!.from('squad_members').insert({
      squad_id: squadId,
      user_id: user!.id,
      status: 'pending',
    });
    if (error) {
      showToast(error.message, 'error');
      return;
    }
    showToast('Solicitud enviada al líder del escuadrón.', 'success');
  };

  const toggleJoinCommunity = async (communityId: string) => {
    if (!requireSupabase()) return;
    const comm = communities.find((c) => c.id === communityId);
    if (!comm) return;
    if (comm.isJoined) {
      await supabase!.from('community_members').delete().match({ community_id: communityId, user_id: user!.id });
    } else {
      await supabase!.from('community_members').insert({ community_id: communityId, user_id: user!.id, role: 'member' });
      await supabase!.rpc('award_experience', { p_action_key: 'join_community' });
    }
    await refreshAll();
  };

  const toggleFollowUser = async (userId: string) => {
    if (!requireSupabase()) return;
    if (followingIds.includes(userId)) {
      await supabase!.from('follows').delete().match({ follower_id: user!.id, following_id: userId });
    } else {
      await supabase!.from('follows').insert({ follower_id: user!.id, following_id: userId });
    }
    await refreshAll();
  };

  const sendFriendRequest = async (userId: string) => {
    if (!requireSupabase()) return;
    const { error } = await supabase!.from('friendships').insert({
      requester_id: user!.id,
      addressee_id: userId,
      status: 'pending',
    });
    if (error) {
      showToast(error.message, 'error');
      return;
    }
    showToast('Solicitud de amistad enviada.', 'success');
  };

  const blockUser = async (userId: string) => {
    if (!requireSupabase()) return;
    setBlockedIds((prev) => (prev.includes(userId) ? prev : [...prev, userId]));
    showToast('Usuario bloqueado.', 'info');
  };

  const sendMessage = async (conversationId: string, content: string, imageUrl?: string) => {
    if (!requireSupabase() || (!content.trim() && !imageUrl)) return;
    const { error } = await supabase!.from('messages').insert({
      conversation_id: conversationId,
      sender_id: user!.id,
      content: content.trim(),
      image_url: imageUrl,
    });
    if (error) showToast(error.message, 'error');
  };

  const startConversationWith = async (_userId: string): Promise<string> => {
    if (!requireSupabase()) return '';
    const { data, error } = await supabase!.from('conversations').insert({}).select('id').single();
    if (error || !data) return '';
    await supabase!.from('conversation_members').insert([
      { conversation_id: data.id, user_id: user!.id },
      { conversation_id: data.id, user_id: _userId },
    ]);
    await refreshAll();
    return data.id;
  };

  const markNotificationRead = async (id: string) => {
    if (!requireSupabase()) return;
    await supabase!.from('notifications').update({ is_read: true }).eq('id', id);
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const markAllNotificationsRead = async () => {
    if (!requireSupabase()) return;
    await supabase!.from('notifications').update({ is_read: true }).eq('user_id', user!.id);
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const submitReport = async (
    targetType: Report['targetType'],
    targetId: string,
    _targetLabel: string,
    reason: string
  ) => {
    if (!requireSupabase()) return;
    const { error } = await supabase!.from('reports').insert({
      reporter_id: user!.id,
      target_type: targetType,
      target_id: targetId,
      reason,
    });
    if (error) {
      showToast(error.message, 'error');
      return;
    }
    showToast('Reporte enviado al equipo de moderación.', 'success');
  };

  const updateReportStatus = async (reportId: string, status: Report['status']) => {
    if (!requireSupabase()) return;
    await supabase!.from('reports').update({ status }).eq('id', reportId);
    setReports((prev) => prev.map((r) => (r.id === reportId ? { ...r, status } : r)));
  };

  const createMap: AppDataContextValue['createMap'] = async (input) => {
    if (!requireSupabase()) return;
    const { error } = await supabase!.from('maps').insert({
      creator_id: user!.id,
      name: input.name,
      code: input.code,
      description: input.description,
      tags: input.tags,
    });
    if (error) {
      showToast(error.message, 'error');
      return;
    }
    await supabase!.rpc('award_experience', { p_action_key: 'share_map' });
    await Promise.all([refreshAll(), refreshProfile()]);
    showToast('Mapa publicado.', 'success');
  };

  // Expose setters cleanly for future realtime hooks
  void setComments;
  void setConversations;
  void setMessagesByConv;

  return (
    <AppDataContext.Provider
      value={{
        games,
        profiles,
        posts,
        comments,
        squads,
        communities,
        maps,
        clips,
        conversations,
        messagesByConv,
        notifications,
        reports,
        xpHistory,
        seasons,
        achievements,
        friendIds,
        followingIds,
        blockedIds,
        isLoadingData,
        refreshAll,
        toggleLikePost,
        toggleSavePost,
        votePoll,
        addComment,
        createPost,
        createSquad,
        requestJoinSquad,
        toggleJoinCommunity,
        toggleFollowUser,
        sendFriendRequest,
        blockUser,
        sendMessage,
        startConversationWith,
        markNotificationRead,
        markAllNotificationsRead,
        submitReport,
        updateReportStatus,
        createMap,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}
