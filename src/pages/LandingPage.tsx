import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Gamepad2,
  Map as MapIcon,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Video,
} from 'lucide-react';
import { GAMES_CATALOG } from '../data/gamesCatalog';
import { RANQNITE_RANKS } from '../utils/ranks';
import { Button } from '../components/ui/Button';
import { RanqniteLogo } from '../components/ui/RanqniteLogo';
import { RankBadge } from '../components/ui/RankBadge';

export const LandingPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-dvh bg-black text-white rq-grid-bg">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#222226] bg-black/85 backdrop-blur-xl pt-safe">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link to="/">
            <RanqniteLogo size="md" />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <a href="#games" className="hover:text-white transition-colors">Videojuegos</a>
            <a href="#discover" className="hover:text-white transition-colors">Jugadores</a>
            <a href="#ranks" className="hover:text-white transition-colors">Rangos</a>
            <a href="#communities" className="hover:text-white transition-colors">Comunidades</a>
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/login">
              <Button variant="ghost" size="sm">{t('common.signIn')}</Button>
            </Link>
            <Link to="/register">
              <Button variant="primary" size="sm">{t('common.signUp')}</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden pt-14 pb-20 sm:pt-24 sm:pb-28">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[700px] -translate-x-1/2 rounded-full bg-white/8 blur-[130px]" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="mb-6 flex justify-center"
          >
            <RanqniteLogo size="lg" showWordmark={false} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#2E2E34] bg-[#0B0B0C] px-4 py-1.5 text-xs font-medium text-zinc-200"
          >
            <Sparkles className="h-3.5 w-3.5 text-white" />
            <span>{t('landing.heroBadge')}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="mx-auto mt-6 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl leading-[1.06]"
          >
            {t('landing.heroTitle')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mx-auto mt-5 max-w-2xl text-base text-zinc-400 sm:text-lg leading-relaxed"
          >
            {t('landing.heroSubtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5"
          >
            <Link to="/register" className="w-full sm:w-auto">
              <Button variant="primary" size="lg" className="w-full sm:w-auto rq-glow-white" icon={<ArrowRight className="h-4 w-4" />}>
                {t('landing.ctaRegister')}
              </Button>
            </Link>
            <Link to="/login" className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                {t('common.signIn')}
              </Button>
            </Link>
          </motion.div>

          <p className="mt-5 text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
            {t('brand.slogan')}
          </p>
        </div>
      </section>

      {/* Supported Games Showcase */}
      <section id="games" className="border-t border-[#222226] bg-[#060607] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">Ecosistema Multi-Juego</span>
              <h2 className="mt-1 font-display text-3xl font-bold text-white">Comienza en Fortnite y expande tu comunidad</h2>
            </div>
            <p className="text-xs text-zinc-400 max-w-md">
              Estética monocromática de alto contraste diseñada para escritorio y iPhone.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GAMES_CATALOG.map((game, idx) => (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="group relative overflow-hidden rounded-2xl border border-[#222226] bg-[#0B0B0C] hover:border-zinc-500 transition-all"
              >
                <div className="relative h-32 overflow-hidden border-b border-[#222226]">
                  <img
                    src={game.coverUrl}
                    alt=""
                    className="h-full w-full object-cover grayscale contrast-125 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/30 to-transparent" />
                  <div className="absolute bottom-3 left-4 flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-black/80 backdrop-blur-md p-2">
                      <img src={game.logoUrl} alt={game.name} className="h-full w-full object-contain" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-white">{game.name}</h3>
                      <p className="text-[11px] text-zinc-400">{game.genre}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs text-zinc-300 line-clamp-2">{game.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Sections */}
      <section id="discover" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid gap-8 md:grid-cols-2 items-center">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">01 • Jugadores Auténticos</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">Sin bots. Sin cuentas falsas. Solo comunidad real.</h2>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
              Cada perfil en Ranqnite pertenece a una persona verificada mediante Supabase Auth. Filtra por videojuego, región manual, idioma, plataforma, disponibilidad y micrófono.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-zinc-300">
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-white" /> Verificación por correo, OAuth o teléfono OTP</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-white" /> Controles de privacidad granular y reportes activos</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-white" /> Mensajería privada e invitaciones a escuadrones</li>
            </ul>
          </div>
          <div className="rq-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white">
              <Users className="h-4 w-4" /> 02 • Find a Squad
            </div>
            <h3 className="font-display text-xl font-bold text-white">Completa tu dúo, trío o escuadrón</h3>
            <p className="text-sm text-zinc-400">
              Publica qué modo vas a jugar, cuántos jugadores necesitas y el nivel esperado. Otros jugadores reales solicitan unirse al instante.
            </p>
            <div className="flex items-center gap-3 pt-2 text-xs text-zinc-400">
              <Gamepad2 className="h-4 w-4 text-white" />
              <span>Búsquedas filtradas por videojuego, región e idioma</span>
            </div>
          </div>
        </div>
      </section>

      {/* Ranks & Progression */}
      <section id="ranks" className="border-t border-[#222226] bg-[#060607] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">03 • Puntos, Experiencia y Rankings</span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white">Sube de rango aportando valor a la comunidad</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-400">
            Experiencia validada en servidor PostgreSQL con protección anti-spam y anti-manipulación. De Bronze a Legend.
          </p>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {RANQNITE_RANKS.map((r) => (
              <div key={r.tier} className="rq-card p-3.5 flex flex-col items-center gap-2">
                <RankBadge tier={r.tier} size="md" />
                <span className="font-mono text-[11px] text-zinc-500">{r.minXp.toLocaleString()}+ XP</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content & Communities */}
      <section id="communities" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid gap-6 md:grid-cols-3">
          <div className="rq-card p-6">
            <Video className="h-6 w-6 text-white" />
            <h3 className="mt-4 font-display text-lg font-bold text-white">Clips y Feed Social</h3>
            <p className="mt-2 text-sm text-zinc-400">
              Comparte tus mejores jugadas, resultados de partidas y estrategias con jugadores de tus mismos títulos.
            </p>
          </div>
          <div className="rq-card p-6">
            <MapIcon className="h-6 w-6 text-white" />
            <h3 className="mt-4 font-display text-lg font-bold text-white">Mapas y Códigos UEFN</h3>
            <p className="mt-2 text-sm text-zinc-400">
              Descubre y publica mapas creativos de Fortnite y otros juegos con códigos copiables y etiquetas.
            </p>
          </div>
          <div className="rq-card p-6">
            <ShieldCheck className="h-6 w-6 text-white" />
            <h3 className="mt-4 font-display text-lg font-bold text-white">Comunidades Seguras</h3>
            <p className="mt-2 text-sm text-zinc-400">
              Grupos por juego, idioma o región con moderación activa y controles de privacidad para toda la comunidad.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-3xl border border-[#2E2E34] bg-[#0B0B0C] p-8 sm:p-12 text-center">
            <Trophy className="mx-auto h-9 w-9 text-white" />
            <h2 className="mt-4 font-display text-3xl font-bold text-white">Sé parte de la primera generación de Ranqnite</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">
              Crea tu cuenta real, configura tu perfil gamer y ayuda a construir una comunidad transparente desde el día uno.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
              <Link to="/register">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">Crear cuenta ahora</Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">Iniciar sesión</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#222226] bg-black py-12 pb-safe">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <RanqniteLogo size="sm" />
            <p className="mt-2 text-xs text-zinc-500">{t('brand.slogan')}</p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs text-zinc-400">
            <Link to="/privacy" className="hover:text-white">Privacidad y Seguridad</Link>
            <Link to="/login" className="hover:text-white">Iniciar sesión</Link>
            <Link to="/register" className="hover:text-white">Registrarse</Link>
          </div>
          <p className="text-xs text-zinc-600">© 2026 Ranqnite. Plataforma social gamer global.</p>
        </div>
      </footer>
    </div>
  );
};
