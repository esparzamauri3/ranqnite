-- ============================================================================
-- RANQNITE — 002 Cleanup Demo Data, Seed Reference Games & Anti-Bot Limits
-- ============================================================================

-- 1. Safe cleanup of any legacy demo records (never touches authentic users)
delete from public.posts where id::text like 'demo-%';
delete from public.squads where id::text like 'demo-%';
delete from public.communities where id::text like 'demo-%';

-- 2. Seed official supported games reference catalog
insert into public.games (slug, name, genre, publisher, accent_color, supports_creative_maps, ranks)
values
  ('fortnite', 'Fortnite', 'Battle Royale / Creative', 'Epic Games', '#B8FF2E', true, '["Bronze","Silver","Gold","Platinum","Diamond","Elite","Champion","Unreal"]'::jsonb),
  ('valorant', 'Valorant', 'Tactical Shooter', 'Riot Games', '#F43F5E', false, '["Iron","Bronze","Silver","Gold","Platinum","Diamond","Ascendant","Immortal","Radiant"]'::jsonb),
  ('minecraft', 'Minecraft', 'Sandbox / Survival', 'Mojang', '#22C55E', true, '["Builder","Redstone Engineer","Speedrunner","SMP Leader"]'::jsonb),
  ('rocket-league', 'Rocket League', 'Vehicular Soccer', 'Psyonix', '#38BDF8', false, '["Bronze","Silver","Gold","Platinum","Diamond","Champion","Grand Champion","SSL"]'::jsonb),
  ('call-of-duty', 'Call of Duty', 'FPS / Warzone', 'Activision', '#A3E635', false, '["Bronze","Silver","Gold","Platinum","Diamond","Crimson","Iridescent","Top 250"]'::jsonb),
  ('apex-legends', 'Apex Legends', 'Battle Royale', 'Electronic Arts', '#EF4444', false, '["Rookie","Bronze","Silver","Gold","Platinum","Diamond","Master","Apex Predator"]'::jsonb),
  ('roblox', 'Roblox', 'Social / UGC', 'Roblox Corp', '#EC4899', true, '["Creator","Competitive","Explorer"]'::jsonb),
  ('counter-strike-2', 'Counter-Strike 2', 'Tactical FPS', 'Valve', '#F59E0B', false, '["Silver","Gold Nova","Master Guardian","LE","Supreme","Global Elite"]'::jsonb),
  ('league-of-legends', 'League of Legends', 'MOBA', 'Riot Games', '#60A5FA', false, '["Iron","Bronze","Silver","Gold","Platinum","Emerald","Diamond","Master","Challenger"]'::jsonb)
on conflict (slug) do update set
  name = excluded.name,
  genre = excluded.genre,
  publisher = excluded.publisher,
  accent_color = excluded.accent_color,
  supports_creative_maps = excluded.supports_creative_maps,
  ranks = excluded.ranks;

-- 3. Seed Season 1
insert into public.ranking_seasons (name, code, starts_at, ends_at, is_active)
values ('Temporada 1: Genesis', 'S1-GENESIS', now(), now() + interval '90 days', true)
on conflict (code) do nothing;

-- 4. Anti-spam / Anti-bot rate limit trigger on posts
create or replace function public.enforce_post_rate_limit()
returns trigger
language plpgsql
as $$
declare
  v_recent integer;
begin
  select count(*) into v_recent
  from public.posts
  where author_id = new.author_id
    and created_at > now() - interval '10 minutes';

  if v_recent >= 5 then
    raise exception 'Rate limit exceeded: please wait before posting again.';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_posts_rate_limit on public.posts;
create trigger trg_posts_rate_limit
  before insert on public.posts
  for each row execute function public.enforce_post_rate_limit();
