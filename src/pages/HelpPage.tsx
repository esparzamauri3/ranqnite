import React from 'react';
import { HelpCircle, Shield, Trophy, Users } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';

const FAQS = [
  {
    q: '¿Cómo funciona el sistema de XP y rangos de Ranqnite?',
    a: 'Ganas XP por acciones positivas validadas en el servidor: completar tu perfil, publicar contenido útil, compartir mapas o participar en comunidades. Los rangos propios de Ranqnite (Bronze a Legend) son independientes de tu rango en Fortnite u otros juegos.',
  },
  {
    q: '¿Cómo encuentro compañeros de mi mismo idioma y región?',
    a: 'En la sección Descubrir jugadores puedes combinar filtros de videojuego, región manual, idioma, plataforma, disponibilidad y preferencia de micrófono.',
  },
  {
    q: '¿Cómo reporto un comportamiento abusivo o spam?',
    a: 'Usa el botón de Reportar en cualquier publicación, perfil o conversación privada. El equipo de moderación revisará el caso desde el Panel de Administración.',
  },
];

export const HelpPage: React.FC = () => {
  return (
    <AppShell>
      <div className="space-y-5 max-w-3xl">
        <div>
          <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
            <HelpCircle className="h-6 w-6 text-[#B8FF2E]" /> Centro de Ayuda
          </h1>
          <p className="text-xs text-[#9CA3B8]">Guías rápidas para aprovechar Ranqnite al máximo.</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rq-card p-4">
            <Users className="h-5 w-5 text-[#B8FF2E]" />
            <h2 className="mt-2 text-sm font-bold text-white">Squads</h2>
            <p className="mt-1 text-xs text-[#8E96AD]">Publica búsquedas claras indicando modo, región y rango.</p>
          </div>
          <div className="rq-card p-4">
            <Trophy className="h-5 w-5 text-[#7C5CFF]" />
            <h2 className="mt-2 text-sm font-bold text-white">Progresión</h2>
            <p className="mt-1 text-xs text-[#8E96AD]">Las acciones repetitivas tienen límites anti-spam en servidor.</p>
          </div>
          <div className="rq-card p-4">
            <Shield className="h-5 w-5 text-[#38BDF8]" />
            <h2 className="mt-2 text-sm font-bold text-white">Seguridad</h2>
            <p className="mt-1 text-xs text-[#8E96AD]">Nunca compartas contraseñas ni enlaces sospechosos.</p>
          </div>
        </div>

        <div className="space-y-3">
          {FAQS.map((item) => (
            <div key={item.q} className="rq-card p-5">
              <h3 className="font-display text-sm font-bold text-white">{item.q}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
};
