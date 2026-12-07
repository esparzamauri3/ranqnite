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
    <div className="min-h-screen bg-[#0A0B0E] text-[#F4F6FB] rq-grid-bg">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#232836]/80 bg-[#0A0B0E]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link to="/">
            <RanqniteLogo size="md" />
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm text-[#A5ADBE]">
            <a href="#games" className="hover:text-white transition-colors">Videojuegos</a>
            <a href="#discover" className="hover:text-white transition-colors">Jugadores</a>
            <a href="#ranks" className="hover:text-white transition-colors">Rangos</a>
            <a href="#communities" className="hover:text-white transition-colors">Comunidades</a>
          </nav>

          <div className="flex items-center gap-2.5">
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
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-24">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[700px] -translate-x-1/2 rounded-full bg-[#B8FF2E]/10 blur-[120px]" />
        <div className="pointer-events-none absolute top-24 right-12 h-72 w-72 rounded-full bg-[#7C5CFF]/15 blur-[110px]" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#2A3040] bg-[#12141A]/90 px-4 py-1.5 text-xs font-medium text-[#D9FF85]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#B8FF2E]" />
            <span>{t('landing.heroBadge')}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="mx-auto mt-6 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl leading-[1.08]"
          >
            {t('landing.heroTitle')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mx-auto mt-5 max-w-2xl text-base text-[#A5ADBE] sm:text-lg leading-relaxed"
          >
            {t('landing.heroSubtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Link to="/register">
              <Button variant="primary" size="lg" className="rq-glow-lime" icon={<ArrowRight className="h-4 w-4" />}>
                {t('landing.ctaRegister')}
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="secondary" size="lg">
                {t('common.signIn')}
              </Button>
            </Link>
          </motion.div>

          <p className="mt-4 text-xs font-mono uppercase tracking-widest text-[#7B839B]">
            {t('brand.slogan')}
          </p>
        </div>
      </section>

      {/* Supported Games Showcase with Real Visual Identities */}
      <section id="games" className="border-t border-[#232836]/80 bg-[#0D0F14]/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#B8FF2E]">Ecosistema Multi-Juego</span>
              <h2 className="mt-1 font-display text-3xl font-bold text-white">Comienza en Fortnite y expande tu comunidad</h2>
            </div>
            <p className="text-xs text-[#8E96AD] max-w-md">
              Arquitectura preparada para conectar jugadores reales por título, plataforma, idioma y estilo de juego.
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
                className="group relative overflow-hidden rounded-2xl border border-[#232836] bg-[#12141A] hover:border-[#3A4258] transition-all"
              >
                <div className="relative h-28 overflow-hidden border-b border-[#232836]">
                  <img src={game.coverUrl} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12141A] via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/60 backdrop-blur-sm p-1.5">
                      <img src={game.logoUrl} alt={game.name} className="h-full w-full object-contain" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-white">{game.name}</h3>
                      <p className="text-[11px] text-[#9CA3B8]">{game.genre}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs text-[#CBD5E1] line-clamp-2">{game.description}</p>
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
            <span className="text-xs font-mono uppercase tracking-wider text-[#B8FF2E]">01 • Jugadores Auténticos</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">Sin bots. Sin cuentas falsas. Solo comunidad real.</h2>
            <p className="mt-3 text-sm text-[#A5ADBE] leading-relaxed">
              Cada perfil en Ranqnite pertenece a una persona verificada mediante Supabase Auth. Filtra por videojuego, región manual, idioma, plataforma, disponibilidad y micrófono.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#CBD5E1]">
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#B8FF2E]" /> Verificación por correo, OAuth o teléfono OTP</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#B8FF2E]" /> Controles de privacidad granular y reportes activos</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#B8FF2E]" /> Mensajería privada e invitaciones a escuadrones</li>
            </ul>
          </div>
          <div className="rq-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#7C5CFF]">
              <Users className="h-4 w-4" /> 02 • Find a Squad
            </div>
            <h3 className="font-display text-xl font-bold text-white">Completa tu dúo, trío o escuadrón</h3>
            <p className="text-sm text-[#A5ADBE]">
              Publica qué modo vas a jugar, cuántos jugadores necesitas y el nivel esperado. Otros jugadores reales solicitan unirse al instante.
            </p>
            <div className="flex items-center gap-3 pt-2 text-xs text-[#9CA3B8]">
              <Gamepad2 className="h-4 w-4 text-[#B8FF2E]" />
              <span>Búsquedas filtradas por videojuego, región e idioma</span>
            </div>
          </div>
        </div>
      </section>

      {/* Ranks & Progression */}
      <section id="ranks" className="border-t border-[#232836]/80 bg-[#0D0F14]/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
          <span className="text-xs font-mono uppercase tracking-wider text-[#B8FF2E]">03 • Puntos, Experiencia y Rankings</span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white">Sube de rango aportando valor a la comunidad</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#A5ADBE]">
            Experiencia validada en servidor PostgreSQL con protección anti-spam y anti-manipulación. De Bronze a Legend.
          </p>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {RANQNITE_RANKS.map((r) => (
              <div key={r.tier} className="rq-card p-3.5 flex flex-col items-center gap-2">
                <RankBadge tier={r.tier} size="md" />
                <span className="font-mono text-[11px] text-[#7B839B]">{r.minXp.toLocaleString()}+ XP</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content & Communities */}
      <section id="communities" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid gap-6 md:grid-cols-3">
          <div className="rq-card p-6">
            <Video className="h-6 w-6 text-[#B8FF2E]" />
            <h3 className="mt-4 font-display text-lg font-bold text-white">Clips y Feed Social</h3>
            <p className="mt-2 text-sm text-[#A5ADBE]">
              Comparte tus mejores jugadas, resultados de partidas y estrategias con jugadores de tus mismos títulos.
            </p>
          </div>
          <div className="rq-card p-6">
            <MapIcon className="h-6 w-6 text-[#7C5CFF]" />
            <h3 className="mt-4 font-display text-lg font-bold text-white">Mapas y Códigos UEFN</h3>
            <p className="mt-2 text-sm text-[#A5ADBE]">
              Descubre y publica mapas creativos de Fortnite y otros juegos con códigos copiables y etiquetas.
            </p>
          </div>
          <div className="rq-card p-6">
            <ShieldCheck className="h-6 w-6 text-[#38BDF8]" />
            <h3 className="mt-4 font-display text-lg font-bold text-white">Comunidades Seguras</h3>
            <p className="mt-2 text-sm text-[#A5ADBE]">
              Grupos por juego, idioma o región con moderación activa y controles de privacidad para toda la comunidad.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-3xl border border-[#2A3040] bg-gradient-to-br from-[#161A24] via-[#12141A] to-[#171326] p-8 sm:p-12 text-center">
            <Trophy className="mx-auto h-9 w-9 text-[#B8FF2E]" />
            <h2 className="mt-4 font-display text-3xl font-bold text-white">Sé parte de la primera generación de Ranqnite</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#A5ADBE]">
              Crea tu cuenta real, configura tu perfil gamer y ayuda a construir una comunidad transparente desde el día uno.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/register">
                <Button variant="primary" size="lg">Crear cuenta ahora</Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary" size="lg">Iniciar sesión</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#232836] bg-[#0A0B0E] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <RanqniteLogo size="sm" />
            <p className="mt-2 text-xs text-[#7B839B]">{t('brand.slogan')}</p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs text-[#8E96AD]">
            <Link to="/privacy" className="hover:text-white">Privacidad y Seguridad</Link>
            <Link to="/login" className="hover:text-white">Iniciar sesión</Link>
            <Link to="/register" className="hover:text-white">Registrarse</Link>
          </div>
          <p className="text-xs text-[#6B7287]">© 2026 Ranqnite. Plataforma social gamer global.</p>
        </div>
      </footer>
    </div>
  );
};
