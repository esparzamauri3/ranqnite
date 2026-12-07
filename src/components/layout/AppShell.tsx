import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Bell,
  Compass,
  Flame,
  Gamepad2,
  Globe,
  HelpCircle,
  Home,
  LogOut,
  Map as MapIcon,
  MessageSquare,
  Search,
  Settings,
  ShieldAlert,
  Sparkles,
  Trophy,
  User,
  Users,
  Video,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useAppData } from '../../contexts/AppDataContext';
import { LANGUAGE_OPTIONS, type SupportedLanguage } from '../../i18n/translations';
import { Avatar } from '../ui/Avatar';
import { RanqniteLogo } from '../ui/RanqniteLogo';
import { RankBadge, RankProgressCard } from '../ui/RankBadge';

interface AppShellProps {
  children: React.ReactNode;
  hideRightRail?: boolean;
}

export const AppShell: React.FC<AppShellProps> = ({ children, hideRightRail = false }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { currentProfile, signOut } = useAuth();
  const { games, profiles, squads, communities, notifications, conversations, friendIds } = useAppData();
  const [searchQuery, setSearchQuery] = useState('');

  const unreadNotifs = notifications.filter((n) => !n.isRead).length;
  const unreadMsgs = conversations.reduce((acc, c) => acc + c.unreadCount, 0);

  const handleLanguageChange = (lang: SupportedLanguage) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('ranqnite_lang', lang);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/players?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const navItems = [
    { to: '/dashboard', label: t('nav.dashboard'), icon: Home },
    { to: '/players', label: t('nav.players'), icon: Compass },
    { to: '/squads', label: t('nav.squads'), icon: Users },
    { to: '/feed', label: t('nav.feed'), icon: Flame },
    { to: '/games', label: t('nav.games'), icon: Gamepad2 },
    { to: '/rankings', label: t('nav.rankings'), icon: Trophy },
    { to: '/communities', label: t('nav.communities'), icon: Sparkles },
    { to: '/maps', label: t('nav.maps'), icon: MapIcon },
    { to: '/clips', label: t('nav.clips'), icon: Video },
    { to: '/messages', label: t('nav.messages'), icon: MessageSquare, badge: unreadMsgs },
    { to: '/notifications', label: t('nav.notifications'), icon: Bell, badge: unreadNotifs },
    { to: '/profile', label: t('nav.profile'), icon: User },
    { to: '/settings', label: t('nav.settings'), icon: Settings },
  ];

  const onlineFriends = profiles.filter(
    (p) => p.id !== currentProfile?.id && friendIds.includes(p.id) && p.availability !== 'offline'
  );
  const recommendedPlayers = profiles
    .filter((p) => p.id !== currentProfile?.id && !friendIds.includes(p.id))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-[#F4F6FB] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#232836] bg-[#0A0B0E]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 lg:px-6">
          <div className="flex items-center gap-4 lg:hidden">
            <Link to="/dashboard" aria-label="Ranqnite">
              <RanqniteLogo size="sm" />
            </Link>
          </div>

          <form onSubmit={handleSearchSubmit} className="hidden sm:flex flex-1 max-w-md relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7B839B]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('common.searchPlaceholder')}
              className="h-10 w-full rounded-xl border border-[#232836] bg-[#12141A] pl-10 pr-4 text-sm text-white placeholder-[#6B7287] focus:border-[#B8FF2E]/60 focus:outline-none"
            />
          </form>

          <div className="flex items-center gap-2.5 ml-auto">
            <div className="relative flex items-center gap-1.5 rounded-xl border border-[#232836] bg-[#12141A] px-2.5 py-1.5">
              <Globe className="h-3.5 w-3.5 text-[#8E96AD]" />
              <select
                aria-label={t('common.language')}
                value={i18n.language.slice(0, 2)}
                onChange={(e) => handleLanguageChange(e.target.value as SupportedLanguage)}
                className="bg-transparent text-xs font-medium text-[#E2E8F0] focus:outline-none cursor-pointer"
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code} className="bg-[#12141A] text-white">
                    {opt.nativeLabel}
                  </option>
                ))}
              </select>
            </div>

            <Link
              to="/notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#232836] bg-[#12141A] text-[#A5ADBE] hover:border-[#32384A] hover:text-white transition-colors"
              aria-label={t('nav.notifications')}
            >
              <Bell className="h-4 w-4" />
              {unreadNotifs > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B8FF2E] px-1 text-[10px] font-bold text-[#0A0B0E]">
                  {unreadNotifs}
                </span>
              )}
            </Link>

            {currentProfile?.role === 'admin' || currentProfile?.role === 'moderator' ? (
              <Link
                to="/admin"
                className="hidden md:inline-flex items-center gap-1.5 rounded-xl border border-[#7C5CFF]/40 bg-[#7C5CFF]/15 px-3 py-1.5 text-xs font-medium text-[#C4B5FD] hover:bg-[#7C5CFF]/25 transition-colors"
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                {t('nav.admin')}
              </Link>
            ) : null}

            {currentProfile && (
              <Link
                to="/profile"
                className="flex items-center gap-2 rounded-xl border border-[#232836] bg-[#12141A] py-1 pl-1.5 pr-3 hover:border-[#32384A] transition-colors"
              >
                <Avatar src={currentProfile.avatarUrl} name={currentProfile.displayName} size="xs" status={currentProfile.availability} />
                <span className="hidden md:inline text-xs font-medium text-white">{currentProfile.username}</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main 3-Zone Container */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-6 px-4 py-6 pb-24 lg:px-6 lg:pb-8">
        {/* Left Navigation Rail */}
        <aside className="hidden lg:flex w-64 shrink-0 flex-col gap-5">
          <div className="px-2">
            <Link to="/dashboard">
              <RanqniteLogo size="md" />
            </Link>
          </div>

          <nav className="flex flex-col gap-1" aria-label="Navegación principal">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-[#B8FF2E]/12 text-[#B8FF2E] border border-[#B8FF2E]/25'
                        : 'text-[#A5ADBE] hover:bg-[#141720] hover:text-white border border-transparent'
                    }`
                  }
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge ? (
                    <span className="rounded-full bg-[#7C5CFF] px-2 py-0.5 text-[10px] font-bold text-white">
                      {item.badge}
                    </span>
                  ) : null}
                </NavLink>
              );
            })}
          </nav>

          {/* Quick Games */}
          <div className="rq-card p-3.5">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#7B839B]">Juegos</span>
              <Link to="/games" className="text-[11px] text-[#B8FF2E] hover:underline">
                Ver todos
              </Link>
            </div>
            <div className="flex flex-col gap-1.5">
              {games.slice(0, 5).map((g) => {
                const realSquadCount = squads.filter((s) => s.gameSlug === g.slug).length;
                return (
                  <Link
                    key={g.id}
                    to={`/games/${g.slug}`}
                    className="flex items-center justify-between rounded-lg px-2 py-1.5 text-xs text-[#CBD5E1] hover:bg-[#1A1E29] transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <img src={g.logoUrl} alt="" className="h-3.5 w-3.5 object-contain shrink-0" />
                      {g.name}
                    </span>
                    <span className="font-mono text-[10px] text-[#7B839B]">{realSquadCount}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Quick Communities */}
          <div className="rq-card p-3.5">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#7B839B]">Comunidades</span>
              <Link to="/communities" className="text-[11px] text-[#B8FF2E] hover:underline">
                Explorar
              </Link>
            </div>
            <div className="flex flex-col gap-1.5">
              {communities.length === 0 ? (
                <p className="px-2 py-1 text-[11px] text-[#6B7287]">Aún no hay comunidades.</p>
              ) : (
                communities.slice(0, 3).map((c) => (
                  <Link
                    key={c.id}
                    to={`/communities/${c.slug}`}
                    className="truncate rounded-lg px-2 py-1.5 text-xs text-[#CBD5E1] hover:bg-[#1A1E29] transition-colors"
                  >
                    # {c.name}
                  </Link>
                ))
              )}
            </div>
          </div>

          {/* Help & Sign Out */}
          <div className="mt-auto flex items-center justify-between border-t border-[#232836] pt-4 px-2 text-xs text-[#8E96AD]">
            <Link to="/help" className="inline-flex items-center gap-1.5 hover:text-white">
              <HelpCircle className="h-3.5 w-3.5" />
              {t('nav.help')}
            </Link>
            <button
              onClick={async () => {
                await signOut();
                navigate('/');
              }}
              className="inline-flex items-center gap-1.5 text-rose-400/90 hover:text-rose-300 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              {t('common.signOut')}
            </button>
          </div>
        </aside>

        {/* Central Content */}
        <main className="min-w-0 flex-1">{children}</main>

        {/* Right Rail (Desktop XL) */}
        {!hideRightRail && currentProfile && (
          <aside className="hidden xl:flex w-80 shrink-0 flex-col gap-5">
            <RankProgressCard xp={currentProfile.xp} compact />

            {/* Online Friends */}
            <div className="rq-card p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#8E96AD]">
                  Amigos conectados ({onlineFriends.length})
                </h3>
                <Link to="/messages" className="text-[11px] text-[#B8FF2E] hover:underline">
                  Chat
                </Link>
              </div>
              <div className="flex flex-col gap-2.5">
                {onlineFriends.length === 0 ? (
                  <p className="text-xs text-[#6B7287]">Ningún amigo conectado ahora mismo.</p>
                ) : (
                  onlineFriends.map((friend) => (
                    <Link
                      key={friend.id}
                      to={`/profile/${friend.username}`}
                      className="flex items-center justify-between rounded-xl p-1.5 hover:bg-[#181B23] transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Avatar src={friend.avatarUrl} name={friend.displayName} size="sm" status={friend.availability} />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-white">{friend.displayName}</p>
                          <p className="truncate text-[11px] text-[#8E96AD]">
                            {friend.games[0]?.gameName ?? 'Ranqnite'}
                          </p>
                        </div>
                      </div>
                      <RankBadge tier={friend.rankTier} size="sm" showLabel={false} />
                    </Link>
                  ))
                )}
              </div>
            </div>

            {/* Active Squads */}
            <div className="rq-card p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#8E96AD]">
                  Equipos disponibles
                </h3>
                <Link to="/squads" className="text-[11px] text-[#B8FF2E] hover:underline">
                  Ver todos
                </Link>
              </div>
              <div className="flex flex-col gap-2.5">
                {squads.length === 0 ? (
                  <p className="text-xs text-[#6B7287]">No hay equipos abiertos en este momento.</p>
                ) : (
                  squads.slice(0, 3).map((sq) => (
                    <Link
                      key={sq.id}
                      to="/squads"
                      className="rounded-xl border border-[#232836] bg-[#161922] p-3 hover:border-[#32384A] transition-colors"
                    >
                      <div className="flex items-center justify-between text-[11px] text-[#8E96AD]">
                        <span className="font-semibold text-[#B8FF2E]">{sq.gameName}</span>
                        <span>
                          {sq.currentPlayers}/{sq.playersNeeded} jugadores
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-1 text-xs font-semibold text-white">{sq.title}</p>
                      <p className="mt-0.5 text-[11px] text-[#7B839B]">
                        {sq.region} • {sq.desiredRank}
                      </p>
                    </Link>
                  ))
                )}
              </div>
            </div>

            {/* Recommended Players */}
            <div className="rq-card p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#8E96AD]">
                  Jugadores recomendados
                </h3>
                <Link to="/players" className="text-[11px] text-[#B8FF2E] hover:underline">
                  Descubrir
                </Link>
              </div>
              <div className="flex flex-col gap-2.5">
                {recommendedPlayers.length === 0 ? (
                  <p className="text-xs text-[#6B7287]">Todavía no hay otros jugadores registrados.</p>
                ) : (
                  recommendedPlayers.map((pl) => (
                    <Link
                      key={pl.id}
                      to={`/profile/${pl.username}`}
                      className="flex items-center justify-between rounded-xl p-1.5 hover:bg-[#181B23] transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Avatar src={pl.avatarUrl} name={pl.displayName} size="sm" status={pl.availability} />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-white">{pl.displayName}</p>
                          <p className="truncate text-[11px] text-[#8E96AD]">
                            {pl.region} • {pl.games[0]?.inGameRank ?? 'Ranqnite'}
                          </p>
                        </div>
                      </div>
                      <RankBadge tier={pl.rankTier} size="sm" />
                    </Link>
                  ))
                )}
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        className="fixed bottom-0 inset-x-0 z-30 flex items-center justify-around border-t border-[#232836] bg-[#0A0B0E]/95 py-2 backdrop-blur-md lg:hidden"
        aria-label="Navegación móvil"
      >
        {[
          { to: '/dashboard', label: 'Inicio', icon: Home },
          { to: '/players', label: 'Jugadores', icon: Compass },
          { to: '/squads', label: 'Equipo', icon: Users },
          { to: '/feed', label: 'Feed', icon: Flame },
          { to: '/messages', label: 'Chat', icon: MessageSquare },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium ${
                  isActive ? 'text-[#B8FF2E]' : 'text-[#8E96AD]'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};
