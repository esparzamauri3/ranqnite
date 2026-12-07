export type RanqniteRankTier =
  | 'Bronze'
  | 'Silver'
  | 'Gold'
  | 'Platinum'
  | 'Diamond'
  | 'Elite'
  | 'Champion'
  | 'Legend';

export type AvailabilityStatus = 'online' | 'looking_for_squad' | 'in_game' | 'offline';
export type MicPreference = 'always' | 'sometimes' | 'no_mic';
export type Playstyle = 'competitive' | 'casual' | 'tactical' | 'creative' | 'chill';
export type Platform = 'PC' | 'PlayStation' | 'Xbox' | 'Nintendo Switch' | 'Mobile';
export type PrivacyScope = 'public' | 'friends' | 'private';
export type UserRole = 'user' | 'moderator' | 'admin';

export interface Game {
  id: string;
  slug: string;
  name: string;
  genre: string;
  publisher: string;
  description: string;
  accentColor: string;
  coverGradient: string;
  logoUrl: string;
  coverUrl: string;
  shortTag: string;
  supportsCreativeMaps?: boolean;
  ranks: string[];
}

export interface UserGame {
  id: string;
  userId: string;
  gameId: string;
  gameSlug: string;
  gameName: string;
  inGameRank: string;
  platform: Platform;
  isPrimary: boolean;
  hoursPlayed?: number;
}

export interface Profile {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  region: string;
  countryCode: string;
  timezone: string;
  languages: string[];
  platforms: Platform[];
  playstyle: Playstyle;
  usualSchedule: string;
  micPreference: MicPreference;
  availability: AvailabilityStatus;
  xp: number;
  level: number;
  rankTier: RanqniteRankTier;
  reputationScore: number;
  role: UserRole;
  isVerified?: boolean;
  onboardingCompleted?: boolean;
  friendsCount: number;
  followersCount: number;
  followingCount: number;
  postsCount: number;
  clipsCount: number;
  mapsCount: number;
  badges: string[];
  games: UserGame[];
  privacyRegion: PrivacyScope;
  privacyStats: PrivacyScope;
  privacyOnlineStatus: PrivacyScope;
  createdAt: string;
}

export type PostType = 'text' | 'image' | 'clip' | 'map' | 'match_result' | 'poll' | 'question' | 'achievement';

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface Post {
  id: string;
  authorId: string;
  author: Pick<Profile, 'id' | 'username' | 'displayName' | 'avatarUrl' | 'rankTier' | 'level' | 'isVerified'>;
  gameId: string;
  gameName: string;
  gameSlug: string;
  type: PostType;
  content: string;
  mediaUrl?: string;
  mapCode?: string;
  mapName?: string;
  matchSummary?: {
    placement: string;
    eliminations: number;
    mode: string;
  };
  pollOptions?: PollOption[];
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  isLiked?: boolean;
  isSaved?: boolean;
  createdAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  author: Pick<Profile, 'id' | 'username' | 'displayName' | 'avatarUrl' | 'rankTier'>;
  content: string;
  createdAt: string;
}

export type SquadStatus = 'open' | 'almost_full' | 'full' | 'closed';

export interface Squad {
  id: string;
  creatorId: string;
  creator: Pick<Profile, 'id' | 'username' | 'displayName' | 'avatarUrl' | 'rankTier' | 'level'>;
  gameId: string;
  gameName: string;
  gameSlug: string;
  title: string;
  description: string;
  region: string;
  platform: Platform | 'Crossplay';
  mode: string;
  playersNeeded: number;
  currentPlayers: number;
  desiredRank: string;
  language: string;
  micRequired: boolean;
  status: SquadStatus;
  memberIds: string[];
  pendingRequestIds: string[];
  createdAt: string;
}

export type CommunityRole = 'admin' | 'moderator' | 'member';

export interface Community {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: 'game' | 'region' | 'language' | 'competitive' | 'casual';
  gameSlug?: string;
  region?: string;
  language?: string;
  coverGradient: string;
  membersCount: number;
  postsCount: number;
  rules: string[];
  upcomingEvent?: {
    title: string;
    date: string;
    participants: number;
  };
  isJoined?: boolean;
  userRole?: CommunityRole;
}

export interface Clip {
  id: string;
  authorId: string;
  author: Pick<Profile, 'id' | 'username' | 'displayName' | 'avatarUrl' | 'rankTier'>;
  gameSlug: string;
  gameName: string;
  title: string;
  durationSec: number;
  thumbnailGradient: string;
  videoUrl?: string;
  viewsCount: number;
  likesCount: number;
  tags: string[];
  createdAt: string;
}

export interface GameMap {
  id: string;
  creatorId: string;
  creator: Pick<Profile, 'id' | 'username' | 'displayName' | 'avatarUrl' | 'rankTier'>;
  gameSlug: string;
  gameName: string;
  name: string;
  code: string;
  description: string;
  coverGradient: string;
  tags: string[];
  rating: number;
  ratingsCount: number;
  playsCount: number;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  imageUrl?: string;
  createdAt: string;
  readBy: string[];
}

export interface Conversation {
  id: string;
  participant: Pick<Profile, 'id' | 'username' | 'displayName' | 'avatarUrl' | 'availability' | 'rankTier'>;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  isBlocked?: boolean;
}

export type NotificationType =
  | 'friend_request'
  | 'new_follower'
  | 'reply'
  | 'like'
  | 'squad_invite'
  | 'message'
  | 'rank_up'
  | 'recognition'
  | 'community';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  actorName?: string;
  actorAvatar?: string;
  linkTo: string;
  isRead: boolean;
  createdAt: string;
}

export interface Report {
  id: string;
  reporterUsername: string;
  targetType: 'user' | 'post' | 'message' | 'community';
  targetId: string;
  targetLabel: string;
  reason: string;
  status: 'pending' | 'reviewed' | 'resolved' | 'dismissed';
  createdAt: string;
}

export interface ExperienceTransaction {
  id: string;
  userId: string;
  actionKey: string;
  label: string;
  xpDelta: number;
  createdAt: string;
}

export interface RankingSeason {
  id: string;
  name: string;
  code: string;
  startsAt: string;
  endsAt: string;
  isActive: boolean;
}

export interface Achievement {
  id: string;
  code: string;
  name: string;
  description: string;
  xpReward: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}
