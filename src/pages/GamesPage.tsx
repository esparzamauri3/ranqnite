import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Gamepad2, MapPin, Search, Users } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { AppShell } from '../components/layout/AppShell';
import { EmptyState } from '../components/ui/EmptyState';

export const GamesPage: React.FC = () => {
  const { games, profiles, squads } = useAppData();
  const [query, setQuery] = useState('');

  const filtered = games.filter(
    (g) =>
      g.name.toLowerCase().includes(query.toLowerCase()) ||
      g.genre.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AppShell>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Catálogo de videojuegos</h1>
            <p className="text-xs text-[#A1A1AA]">
              Contadores calculados en tiempo real a partir de jugadores y escuadrones registrados.
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar videojuego..."
              className="h-9 w-full rounded-xl border border-[#222226] bg-[#0B0B0C] pl-9 pr-3 text-xs text-white focus:border-[#FFFFFF]/60 focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<Gamepad2 className="h-7 w-7" />}
            title="No encontramos ese videojuego"
            description="Prueba con otro término de búsqueda o limpia el filtro actual."
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((game, idx) => {
              const realPlayersCount = profiles.filter((p) =>
                p.games.some((ug) => ug.gameSlug === game.slug)
              ).length;
              const realSquadsCount = squads.filter((s) => s.gameSlug === game.slug).length;

              return (
                <motion.div
                  key={game.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.03 }}
                >
                  <Link
                    to={`/games/${game.slug}`}
                    className="rq-card overflow-hidden flex flex-col justify-between h-full hover:border-[#3A4258] transition-all group"
                  >
                    <div>
                      <div className="relative h-32 overflow-hidden border-b border-[#222226]">
                        <img
                          src={game.coverUrl}
                          alt=""
                          className="h-full w-full object-cover grayscale contrast-125 transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/30 to-transparent" />
                        <div className="absolute top-3 right-3">
                          {game.supportsCreativeMaps && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/60 backdrop-blur-sm px-2.5 py-0.5 text-[10px] text-[#F4F4F5]">
                              <MapPin className="h-3 w-3 text-[#FFFFFF]" /> Mapas creativos
                            </span>
                          )}
                        </div>
                        <div className="absolute bottom-3 left-4 flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-black/70 backdrop-blur-md p-2">
                            <img src={game.logoUrl} alt={game.name} className="h-full w-full object-contain" />
                          </div>
                          <div>
                            <h2 className="font-display text-lg font-bold text-white group-hover:text-[#FFFFFF] transition-colors">
                              {game.name}
                            </h2>
                            <p className="text-[11px] text-[#A1A1AA]">
                              {game.genre} • {game.publisher}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="p-4">
                        <p className="text-xs text-[#D4D4D8] line-clamp-2">{game.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#222226] px-4 py-3 text-xs text-[#D4D4D8]">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Gamepad2 className="h-3.5 w-3.5 text-[#FFFFFF]" />
                          {realPlayersCount}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-[#FFFFFF]" />
                          {realSquadsCount}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#FFFFFF]">
                        Explorar <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
};
