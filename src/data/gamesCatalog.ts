import type { Game } from '../types';

/**
 * Official reference catalog of supported games.
 * Player and squad counts are NEVER hardcoded here — they are computed dynamically
 * from real authenticated records in Supabase.
 */
export const GAMES_CATALOG: Game[] = [
  {
    id: 'game-fortnite',
    slug: 'fortnite',
    name: 'Fortnite',
    genre: 'Battle Royale / Creative',
    publisher: 'Epic Games',
    description: 'Battle Royale, Zero Build, Reload e islas creativas UEFN con escuadrones competitivos y casuales.',
    accentColor: '#B8FF2E',
    coverGradient: 'from-violet-600/35 via-indigo-900/40 to-[#12141A]',
    logoUrl: '/assets/games/fortnite/logo.svg',
    coverUrl: '/assets/games/fortnite/cover.svg',
    shortTag: 'FN',
    supportsCreativeMaps: true,
    ranks: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Elite', 'Champion', 'Unreal'],
  },
  {
    id: 'game-valorant',
    slug: 'valorant',
    name: 'Valorant',
    genre: 'Tactical Shooter',
    publisher: 'Riot Games',
    description: 'Shooter táctico 5v5 de precisión por rondas con habilidades de agentes y juego en equipo.',
    accentColor: '#F43F5E',
    coverGradient: 'from-rose-600/30 via-slate-900/50 to-[#12141A]',
    logoUrl: '/assets/games/valorant/logo.svg',
    coverUrl: '/assets/games/valorant/cover.svg',
    shortTag: 'VAL',
    ranks: ['Iron', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Ascendant', 'Immortal', 'Radiant'],
  },
  {
    id: 'game-minecraft',
    slug: 'minecraft',
    name: 'Minecraft',
    genre: 'Sandbox / Survival',
    publisher: 'Mojang',
    description: 'Construcción, servidores SMP, redstone técnico, minijuegos y mundos compartidos.',
    accentColor: '#22C55E',
    coverGradient: 'from-emerald-600/30 via-teal-950/50 to-[#12141A]',
    logoUrl: '/assets/games/minecraft/logo.svg',
    coverUrl: '/assets/games/minecraft/cover.svg',
    shortTag: 'MC',
    supportsCreativeMaps: true,
    ranks: ['Builder', 'Redstone Engineer', 'Speedrunner', 'SMP Leader'],
  },
  {
    id: 'game-rocket-league',
    slug: 'rocket-league',
    name: 'Rocket League',
    genre: 'Vehicular Soccer',
    publisher: 'Psyonix',
    description: 'Fútbol arcade de alta velocidad con mecánicas aéreas, dúos, tríos y torneos.',
    accentColor: '#38BDF8',
    coverGradient: 'from-sky-600/30 via-blue-950/50 to-[#12141A]',
    logoUrl: '/assets/games/rocket-league/logo.svg',
    coverUrl: '/assets/games/rocket-league/cover.svg',
    shortTag: 'RL',
    ranks: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Champion', 'Grand Champion', 'SSL'],
  },
  {
    id: 'game-call-of-duty',
    slug: 'call-of-duty',
    name: 'Call of Duty',
    genre: 'FPS / Warzone',
    publisher: 'Activision',
    description: 'Multijugador táctico, Warzone Battle Royale y modos competitivos por escuadrones.',
    accentColor: '#A3E635',
    coverGradient: 'from-lime-700/25 via-neutral-900/50 to-[#12141A]',
    logoUrl: '/assets/games/call-of-duty/logo.svg',
    coverUrl: '/assets/games/call-of-duty/cover.svg',
    shortTag: 'COD',
    ranks: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Crimson', 'Iridescent', 'Top 250'],
  },
  {
    id: 'game-apex-legends',
    slug: 'apex-legends',
    name: 'Apex Legends',
    genre: 'Battle Royale',
    publisher: 'Electronic Arts',
    description: 'Battle Royale basado en leyendas con sinergia de escuadrones de 3 jugadores y movimiento dinámico.',
    accentColor: '#EF4444',
    coverGradient: 'from-red-600/30 via-zinc-900/50 to-[#12141A]',
    logoUrl: '/assets/games/apex-legends/logo.svg',
    coverUrl: '/assets/games/apex-legends/cover.svg',
    shortTag: 'APEX',
    ranks: ['Rookie', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Master', 'Apex Predator'],
  },
  {
    id: 'game-roblox',
    slug: 'roblox',
    name: 'Roblox',
    genre: 'Social / UGC',
    publisher: 'Roblox Corp',
    description: 'Experiencias multijugador creadas por la comunidad, mundos sociales y torneos UGC.',
    accentColor: '#EC4899',
    coverGradient: 'from-pink-600/25 via-slate-900/50 to-[#12141A]',
    logoUrl: '/assets/games/roblox/logo.svg',
    coverUrl: '/assets/games/roblox/cover.svg',
    shortTag: 'RBLX',
    supportsCreativeMaps: true,
    ranks: ['Creator', 'Competitive', 'Explorer'],
  },
  {
    id: 'game-cs2',
    slug: 'counter-strike-2',
    name: 'Counter-Strike 2',
    genre: 'Tactical FPS',
    publisher: 'Valve',
    description: 'FPS competitivo 5v5 por excelencia con economía de rondas, estrategia y Premier.',
    accentColor: '#F59E0B',
    coverGradient: 'from-amber-600/30 via-stone-900/50 to-[#12141A]',
    logoUrl: '/assets/games/cs2/logo.svg',
    coverUrl: '/assets/games/cs2/cover.svg',
    shortTag: 'CS2',
    ranks: ['Silver', 'Gold Nova', 'Master Guardian', 'LE', 'Supreme', 'Global Elite'],
  },
  {
    id: 'game-league-of-legends',
    slug: 'league-of-legends',
    name: 'League of Legends',
    genre: 'MOBA',
    publisher: 'Riot Games',
    description: 'MOBA estratégico 5v5 en la Grieta del Invocador, Clash y dúos de clasificatoria.',
    accentColor: '#60A5FA',
    coverGradient: 'from-blue-600/30 via-indigo-950/50 to-[#12141A]',
    logoUrl: '/assets/games/league-of-legends/logo.svg',
    coverUrl: '/assets/games/league-of-legends/cover.svg',
    shortTag: 'LOL',
    ranks: ['Iron', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Emerald', 'Diamond', 'Master', 'Challenger'],
  },
];

export function findGameBySlugOrName(slug?: string, name?: string): Game | undefined {
  if (slug) {
    const bySlug = GAMES_CATALOG.find((g) => g.slug === slug);
    if (bySlug) return bySlug;
  }
  if (name) {
    return GAMES_CATALOG.find((g) => g.name.toLowerCase() === name.toLowerCase());
  }
  return undefined;
}
