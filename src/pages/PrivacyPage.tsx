import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock, ShieldCheck, UserCheck } from 'lucide-react';
import { RanqniteLogo } from '../components/ui/RanqniteLogo';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0A0B0E] text-[#F4F6FB] px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex items-center justify-between">
          <Link to="/">
            <RanqniteLogo size="md" />
          </Link>
          <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-xs text-[#B8FF2E] hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" /> Ir a la app
          </Link>
        </div>

        <div className="rq-card p-6 sm:p-8 space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#B8FF2E]">Seguridad y Confianza</span>
            <h1 className="mt-1 font-display text-3xl font-bold text-white">Privacidad y Normas de Comunidad</h1>
            <p className="mt-2 text-sm text-[#9CA3B8]">
              Ranqnite es una plataforma social para encontrar compañeros de videojuegos y construir comunidad en un entorno seguro, respetuoso y apto para jugadores jóvenes y adultos.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[#232836] bg-[#0D0F14] p-4">
              <Lock className="h-5 w-5 text-[#B8FF2E]" />
              <h2 className="mt-2 font-display text-sm font-bold text-white">Datos protegidos</h2>
              <p className="mt-1 text-xs text-[#8E96AD]">
                Nunca publicamos tu correo, número de teléfono ni ubicación geográfica exacta.
              </p>
            </div>
            <div className="rounded-xl border border-[#232836] bg-[#0D0F14] p-4">
              <ShieldCheck className="h-5 w-5 text-[#7C5CFF]" />
              <h2 className="mt-2 font-display text-sm font-bold text-white">Moderación activa</h2>
              <p className="mt-1 text-xs text-[#8E96AD]">
                Cualquier perfil, mensaje o publicación sospechosa puede ser bloqueada y reportada al instante.
              </p>
            </div>
            <div className="rounded-xl border border-[#232836] bg-[#0D0F14] p-4">
              <UserCheck className="h-5 w-5 text-[#38BDF8]" />
              <h2 className="mt-2 font-display text-sm font-bold text-white">Control granular</h2>
              <p className="mt-1 text-xs text-[#8E96AD]">
                Configura si tu región, estadísticas y estado en línea son públicos, solo para amigos o privados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
