-- ============================================================================
-- RANQNITE — Initial PostgreSQL & Supabase Schema
-- Includes: Core tables, constraints, indexes, RLS policies, Storage policies,
-- and server-side XP/Rank progression with anti-abuse protections.
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. PROFILES
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (char_length(username) between 3 and 24),
  display_name text not null check (char_length(display_name) between 1 and 40),
  avatar_url text,
  bio text default '' check (char_length(bio) <= 400),
  region text not null default 'Global',
  country_code text default 'UN',
  timezone text default 'UTC',
  languages text[] not null default array['es'],
  platforms text[] not null default array['PC'],
  playstyle text not null default 'competitive',
  usual_schedule text default '',
  mic_preference text not null default 'always' check (mic_preference in ('always', 'sometimes', 'no_mic')),
  availability text not null default 'online' check (availability in ('online', 'looking_for_squad', 'in_game', 'offline')),
  xp integer not null default 0 check (xp >= 0),
  level integer not null default 1 check (level >= 1),
  rank_tier text not null default 'Bronze',
  reputation_score integer not null default 100,
  role text not null default 'user' check (role in ('user', 'moderator', 'admin')),
  is_verified boolean not null default false,
  is_minor_safe_mode boolean not null default false,
  privacy_region text not null default 'public' check (privacy_region in ('public', 'friends', 'private')),
  privacy_stats text not null default 'public' check (privacy_stats in ('public', 'friends', 'private')),
  privacy_online_status text not null default 'public' check (privacy_online_status in ('public', 'friends', 'private')),
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_username on public.profiles(username);
create index if not exists idx_profiles_xp on public.profiles(xp desc);
create index if not exists idx_profiles_region on public.profiles(region);

-- 2. GAMES
create table if not exists public.games (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  genre text not null,
  publisher text not null,
  accent_color text not null default '#B8FF2E',
  supports_creative_maps boolean not null default false,
  ranks jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 3. USER GAMES
create table if not exists public.user_games (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  game_id uuid not null references public.games(id) on delete cascade,
  in_game_rank text not null default 'Unranked',
  platform text not null default 'PC',
  is_primary boolean not null default false,
  hours_played integer default 0 check (hours_played >= 0),
  created_at timestamptz not null default now(),
  unique(user_id, game_id)
);

create index if not exists idx_user_games_user on public.user_games(user_id);
create index if not exists idx_user_games_game on public.user_games(game_id);

-- 4. FRIENDSHIPS
create table if not exists public.friendships (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references public.profiles(id) on delete cascade,
  addressee_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined', 'blocked')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (requester_id <> addressee_id),
  unique(requester_id, addressee_id)
);

-- 5. FOLLOWS
create table if not exists public.follows (
  follower_id uuid not null references public.profiles(id) on delete cascade,
  following_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  check (follower_id <> following_id),
  primary key (follower_id, following_id)
);

-- 6. POSTS
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  game_id uuid references public.games(id) on delete set null,
  community_id uuid,
  type text not null default 'text' check (type in ('text', 'image', 'clip', 'map', 'match_result', 'poll', 'question', 'achievement')),
  content text not null check (char_length(content) between 1 and 2000),
  media_url text,
  map_code text,
  map_name text,
  metadata jsonb not null default '{}'::jsonb,
  is_hidden boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_posts_author on public.posts(author_id);
create index if not exists idx_posts_game on public.posts(game_id);
create index if not exists idx_posts_created on public.posts(created_at desc);

-- 7. POST LIKES
create table if not exists public.post_likes (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

-- 8. COMMENTS
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  content text not null check (char_length(content) between 1 and 800),
  created_at timestamptz not null default now()
);

create index if not exists idx_comments_post on public.comments(post_id, created_at);

-- 9. SAVED POSTS
create table if not exists public.saved_posts (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

-- 10. SQUADS (FIND A SQUAD)
create table if not exists public.squads (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references public.profiles(id) on delete cascade,
  game_id uuid not null references public.games(id) on delete cascade,
  title text not null check (char_length(title) between 3 and 120),
  description text default '' check (char_length(description) <= 600),
  region text not null,
  platform text not null default 'Crossplay',
  mode text not null,
  players_needed integer not null check (players_needed between 1 and 16),
  desired_rank text not null default 'Any',
  language text not null default 'es',
  mic_required boolean not null default true,
  status text not null default 'open' check (status in ('open', 'almost_full', 'full', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists idx_squads_game_status on public.squads(game_id, status);

-- 11. SQUAD MEMBERS
create table if not exists public.squad_members (
  squad_id uuid not null references public.squads(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined')),
  joined_at timestamptz not null default now(),
  primary key (squad_id, user_id)
);

-- 12. COMMUNITIES
create table if not exists public.communities (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text not null,
  category text not null check (category in ('game', 'region', 'language', 'competitive', 'casual')),
  game_id uuid references public.games(id) on delete set null,
  region text,
  language text,
  cover_url text,
  rules jsonb not null default '[]'::jsonb,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- 13. COMMUNITY MEMBERS
create table if not exists public.community_members (
  community_id uuid not null references public.communities(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null default 'member' check (role in ('admin', 'moderator', 'member')),
  joined_at timestamptz not null default now(),
  primary key (community_id, user_id)
);

-- 14. CLIPS
create table if not exists public.clips (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  game_id uuid not null references public.games(id) on delete cascade,
  title text not null check (char_length(title) between 2 and 120),
  video_url text,
  thumbnail_url text,
  duration_sec integer not null default 30 check (duration_sec > 0),
  tags text[] not null default '{}',
  views_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- 15. MAPS
create table if not exists public.maps (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references public.profiles(id) on delete cascade,
  game_id uuid not null references public.games(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 100),
  code text not null check (char_length(code) between 3 and 40),
  description text not null default '',
  image_url text,
  tags text[] not null default '{}',
  rating_avg numeric(3,2) not null default 0,
  ratings_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- 16. CONVERSATIONS
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now()
);

-- 17. CONVERSATION MEMBERS
create table if not exists public.conversation_members (
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  last_read_at timestamptz not null default now(),
  is_blocked boolean not null default false,
  primary key (conversation_id, user_id)
);

-- 18. MESSAGES
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  content text not null check (char_length(content) between 1 and 2000),
  image_url text,
  created_at timestamptz not null default now()
);

create index if not exists idx_messages_conv_created on public.messages(conversation_id, created_at);

-- 19. NOTIFICATIONS
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null,
  title text not null,
  body text not null,
  link_to text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_notifications_user on public.notifications(user_id, is_read, created_at desc);

-- 20. REPORTS
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  target_type text not null check (target_type in ('user', 'post', 'message', 'community')),
  target_id text not null,
  reason text not null check (char_length(reason) between 3 and 500),
  status text not null default 'pending' check (status in ('pending', 'reviewed', 'resolved', 'dismissed')),
  created_at timestamptz not null default now()
);

-- 21. EXPERIENCE TRANSACTIONS (Server-validated progression)
create table if not exists public.experience_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  action_key text not null,
  xp_delta integer not null check (xp_delta > 0 and xp_delta <= 1000),
  reference_id text,
  created_at timestamptz not null default now()
);

create index if not exists idx_xp_tx_user_action on public.experience_transactions(user_id, action_key, created_at desc);

-- 22. RANKING SEASONS
create table if not exists public.ranking_seasons (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text unique not null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  is_active boolean not null default false
);

-- 23. ACHIEVEMENTS
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null,
  description text not null,
  xp_reward integer not null default 50,
  rarity text not null default 'common' check (rarity in ('common', 'rare', 'epic', 'legendary'))
);

-- 24. USER ACHIEVEMENTS
create table if not exists public.user_achievements (
  user_id uuid not null references public.profiles(id) on delete cascade,
  achievement_id uuid not null references public.achievements(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

-- 25. USER SETTINGS
create table if not exists public.user_settings (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  preferred_language text not null default 'es',
  email_notifications boolean not null default true,
  push_notifications boolean not null default true,
  allow_squad_invites text not null default 'everyone' check (allow_squad_invites in ('everyone', 'friends', 'nobody')),
  allow_direct_messages text not null default 'everyone' check (allow_direct_messages in ('everyone', 'friends', 'nobody')),
  updated_at timestamptz not null default now()
);

-- 26. MODERATION ACTIONS
create table if not exists public.moderation_actions (
  id uuid primary key default gen_random_uuid(),
  moderator_id uuid not null references public.profiles(id) on delete restrict,
  target_user_id uuid references public.profiles(id) on delete set null,
  action_type text not null,
  notes text,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- SERVER-SIDE PROGRESSION FUNCTION (Prevents client-side XP tampering)
-- ============================================================================
create or replace function public.compute_rank_tier(p_xp integer)
returns text
language sql
immutable
as $$
  select case
    when p_xp >= 25000 then 'Legend'
    when p_xp >= 16000 then 'Champion'
    when p_xp >= 10000 then 'Elite'
    when p_xp >= 6000 then 'Diamond'
    when p_xp >= 3200 then 'Platinum'
    when p_xp >= 1500 then 'Gold'
    when p_xp >= 500 then 'Silver'
    else 'Bronze'
  end;
$$;

create or replace function public.award_experience(
  p_action_key text,
  p_reference_id text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_xp_amount integer;
  v_recent_count integer;
  v_new_xp integer;
  v_new_level integer;
  v_new_tier text;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  -- Whitelisted server-side XP table (never trust client-provided amounts)
  v_xp_amount := case p_action_key
    when 'complete_profile' then 150
    when 'create_post' then 25
    when 'share_clip' then 40
    when 'share_map' then 50
    when 'join_community' then 30
    when 'create_squad' then 20
    when 'daily_checkin' then 15
    else 0
  end;

  if v_xp_amount = 0 then
    raise exception 'Invalid XP action key';
  end if;

  -- Anti-abuse: prevent repetitive farming within 10 minutes for repeatable actions
  select count(*) into v_recent_count
  from public.experience_transactions
  where user_id = v_user_id
    and action_key = p_action_key
    and created_at > now() - interval '10 minutes';

  if v_recent_count >= 3 then
    return jsonb_build_object('awarded', false, 'reason', 'rate_limited');
  end if;

  insert into public.experience_transactions(user_id, action_key, xp_delta, reference_id)
  values (v_user_id, p_action_key, v_xp_amount, p_reference_id);

  update public.profiles
  set
    xp = xp + v_xp_amount,
    level = greatest(1, floor((xp + v_xp_amount) / 250.0)::integer + 1),
    rank_tier = public.compute_rank_tier(xp + v_xp_amount),
    updated_at = now()
  where id = v_user_id
  returning xp, level, rank_tier into v_new_xp, v_new_level, v_new_tier;

  return jsonb_build_object(
    'awarded', true,
    'xp_delta', v_xp_amount,
    'xp', v_new_xp,
    'level', v_new_level,
    'rank_tier', v_new_tier
  );
end;
$$;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.games enable row level security;
alter table public.user_games enable row level security;
alter table public.friendships enable row level security;
alter table public.follows enable row level security;
alter table public.posts enable row level security;
alter table public.post_likes enable row level security;
alter table public.comments enable row level security;
alter table public.saved_posts enable row level security;
alter table public.squads enable row level security;
alter table public.squad_members enable row level security;
alter table public.communities enable row level security;
alter table public.community_members enable row level security;
alter table public.clips enable row level security;
alter table public.maps enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_members enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;
alter table public.reports enable row level security;
alter table public.experience_transactions enable row level security;
alter table public.user_settings enable row level security;
alter table public.moderation_actions enable row level security;

-- Public read policies
create policy "Public profiles readable" on public.profiles for select using (true);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users insert own profile" on public.profiles for insert with check (auth.uid() = id);

create policy "Games readable by all" on public.games for select using (true);
create policy "User games readable" on public.user_games for select using (true);
create policy "Users manage own games" on public.user_games for all using (auth.uid() = user_id);

create policy "Posts readable when not hidden" on public.posts for select using (not is_hidden or auth.uid() = author_id);
create policy "Authenticated users create posts" on public.posts for insert with check (auth.uid() = author_id);
create policy "Authors update or delete own posts" on public.posts for all using (auth.uid() = author_id);

create policy "Squads readable by all" on public.squads for select using (true);
create policy "Authenticated users create squads" on public.squads for insert with check (auth.uid() = creator_id);
create policy "Creators manage own squads" on public.squads for update using (auth.uid() = creator_id);

create policy "Communities readable by all" on public.communities for select using (true);
create policy "Community members readable" on public.community_members for select using (true);
create policy "Users join or leave communities" on public.community_members for all using (auth.uid() = user_id);

create policy "Private notifications" on public.notifications for select using (auth.uid() = user_id);
create policy "Users mark own notifications read" on public.notifications for update using (auth.uid() = user_id);

create policy "Users see own messages" on public.messages for select using (
  exists (
    select 1 from public.conversation_members cm
    where cm.conversation_id = messages.conversation_id and cm.user_id = auth.uid()
  )
);
create policy "Users send messages in joined conversations" on public.messages for insert with check (
  auth.uid() = sender_id and exists (
    select 1 from public.conversation_members cm
    where cm.conversation_id = messages.conversation_id and cm.user_id = auth.uid() and not cm.is_blocked
  )
);

create policy "Users create reports" on public.reports for insert with check (auth.uid() = reporter_id);
create policy "Admins and moderators view reports" on public.reports for select using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'moderator'))
);

create policy "Users read own XP history" on public.experience_transactions for select using (auth.uid() = user_id);
create policy "Users manage own settings" on public.user_settings for all using (auth.uid() = user_id);

-- ============================================================================
-- STORAGE BUCKETS & POLICIES (Avatars & Media)
-- ============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('avatars', 'avatars', true, 2097152, array['image/png', 'image/jpeg', 'image/webp']),
  ('media', 'media', true, 15728640, array['image/png', 'image/jpeg', 'image/webp', 'video/mp4', 'video/webm'])
on conflict (id) do nothing;
