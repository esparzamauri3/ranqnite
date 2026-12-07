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
    accentColor: '#FFFFFF',
    coverGradient: 'from-zinc-800/40 via-zinc-950/60 to-black',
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
    accentColor: '#E4E4E7',
    coverGradient: 'from-zinc-800/40 via-zinc-950/60 to-black',
    logoUrl: '/assets/games/valorant/logo.svg',
    coverUrl: '/assets/games/valorant/cover.svg',
    shortTag: 'VAL',
    ranks: ['Iron', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Ascendant', 'Immortal', 'Radiant'],
  },
  {
    id: 'game-cs2',
    slug: 'counter-strike-2',
    name: 'Counter-Strike 2',
    genre: 'Tactical FPS',
    publisher: 'Valve',
    description: 'FPS competitivo 5v5 por excelencia con economía de rondas, estrategia y Premier.',
    accentColor: '#F4F4F5',
    coverGradient: 'from-zinc-800/40 via-zinc-950/60 to-black',
    logoUrl: '/assets/games/cs2/logo.svg',
    coverUrl: '/assets/games/cs2/cover.jpg',
    shortTag: 'CS2',
    ranks: ['Silver', 'Gold Nova', 'Master Guardian', 'LE', 'Supreme', 'Global Elite'],
  },
  {
    id: 'game-rocket-league',
    slug: 'rocket-league',
    name: 'Rocket League',
    genre: 'Vehicular Soccer',
    publisher: 'Psyonix',
    description: 'Fútbol arcade de alta velocidad con mecánicas aéreas, dúos, tríos y torneos.',
    accentColor: '#D4D4D8',
    coverGradient: 'from-zinc-800/40 via-zinc-950/60 to-black',
    logoUrl: '/assets/games/rocket-league/logo.svg',
    coverUrl: '/assets/games/rocket-league/cover.jpg',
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
    accentColor: '#E4E4E7',
    coverGradient: 'from-zinc-800/40 via-zinc-950/60 to-black',
    logoUrl: '/assets/games/call-of-duty/logo.svg',
    coverUrl: '/assets/games/call-of-duty/cover.jpg',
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
    accentColor: '#F4F4F5',
    coverGradient: 'from-zinc-800/40 via-zinc-950/60 to-black',
    logoUrl: '/assets/games/apex-legends/logo.svg',
    coverUrl: '/assets/games/apex-legends/cover.jpg',
    shortTag: 'APEX',
    ranks: ['Rookie', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Master', 'Apex Predator'],
  },
  {
    id: 'game-minecraft',
    slug: 'minecraft',
    name: 'Minecraft',
    genre: 'Sandbox / Survival',
    publisher: 'Mojang',
    description: 'Construcción, servidores SMP, redstone técnico, minijuegos y mundos compartidos.',
    accentColor: '#D4D4D8',
    coverGradient: 'from-zinc-800/40 via-zinc-950/60 to-black',
    logoUrl: '/assets/games/minecraft/logo.svg',
    coverUrl: '/assets/games/minecraft/cover.svg',
    shortTag: 'MC',
    supportsCreativeMaps: true,
    ranks: ['Builder', 'Redstone Engineer', 'Speedrunner', 'SMP Leader'],
  },
  {
    id: 'game-roblox',
    slug: 'roblox',
    name: 'Roblox',
    genre: 'Social / UGC',
    publisher: 'Roblox Corp',
    description: 'Experiencias multijugador creadas por la comunidad, mundos sociales y torneos UGC.',
    accentColor: '#E4E4E7',
    coverGradient: 'from-zinc-800/40 via-zinc-950/60 to-black',
    logoUrl: '/assets/games/roblox/logo.svg',
    coverUrl: '/assets/games/roblox/cover.svg',
    shortTag: 'RBLX',
    supportsCreativeMaps: true,
    ranks: ['Creator', 'Competitive', 'Explorer'],
  },
  {
    id: 'game-league-of-legends',
    slug: 'league-of-legends',
    name: 'League of Legends',
    genre: 'MOBA',
    publisher: 'Riot Games',
    description: 'MOBA estratégico 5v5 en la Grieta del Invocador, Clash y dúos de clasificatoria.',
    accentColor: '#FFFFFF',
    coverGradient: 'from-zinc-800/40 via-zinc-950/60 to-black',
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
